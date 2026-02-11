import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { parseStringPromise } from 'xml2js';
import { decode } from 'he'; // ✅ Import correcto

@Injectable()
export class SigService {
  async cargaDatosPersonaAsignacion(cedula: string, asig: string): Promise<any> {
    const url = 'http://10.1.6.60/sistema/webservice/ws_fusion_data_sig.php';

    const headers = {
      'Content-Type': 'text/xml;charset=UTF-8',
      'SOAPAction': 'urn:sig_webservice#carga_datos_persona_asignacion',
    };

    const xmlBody = `
      <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:sig_webservice">
        <soapenv:Header/>
        <soapenv:Body>
          <urn:carga_datos_persona_asignacion>
            <cedula>${cedula}</cedula>
            <asig>${asig}</asig>
          </urn:carga_datos_persona_asignacion>
        </soapenv:Body>
      </soapenv:Envelope>
    `.trim();

    try {
      const response = await axios.post(url, xmlBody, { headers });
      const xml = response.data;

      const parsed = await parseStringPromise(xml, { explicitArray: false });
      const body = parsed?.['SOAP-ENV:Envelope']?.['SOAP-ENV:Body'];
      const rawReturn = body?.['ns1:carga_datos_persona_asignacionResponse']?.['return'];

      if (!rawReturn || !rawReturn['_']) {
        throw new Error('No se encontró el contenido esperado en la respuesta SOAP.');
      }

      const decoded = decode(rawReturn['_']); // ✅ Usamos decode directamente
      const parsedJson = JSON.parse(decoded);

      return parsedJson;
    } catch (error) {
      console.error('Error al procesar la respuesta del servicio SIG:', error.message);
      throw error;
    }
  }
}