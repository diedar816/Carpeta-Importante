// Marca esta clase como un proveedor inyectable en NestJS
import { Injectable } from '@nestjs/common';

// Importa axios para hacer solicitudes HTTP
import axios from 'axios';

// Importa el DTO que define la estructura esperada para la consulta en pruebas
import { RegistraduriapruebasDto } from './dto/registraduriapruebas.dto';

// Importa el módulo https para configurar opciones HTTPS personalizadas
import * as https from 'https';

@Injectable()
export class RegistraduriapruebasService {
  // Método que realiza la consulta de cédulas usando los datos recibidos
  async consultarCedulas(data: RegistraduriapruebasDto): Promise<any> {
    // URL del endpoint remoto para ambiente de pruebas
    const url = 'https://busqa.fiscalia.col:7083/fgnanirestapi/v1/ani2/consulta';

    // Credenciales para autenticación básica HTTP
    const auth = {
      username: 'administrador',
      password: '123',
    };

    // Crea un agente HTTPS que no rechaza certificados no autorizados (útil para entornos de desarrollo o pruebas)
    const httpsAgent = new https.Agent({
      rejectUnauthorized: false,
    });

    // Construye el payload para la petición, con token y cédulas
    const payload = {
      token: data.token,
      cedulas: data.cedulas,
    };

    try {
      // Realiza una petición POST al servicio remoto con autenticación y configuración HTTPS personalizada
      const response = await axios.post(url, payload, {
        auth,
        headers: {
          'Content-Type': 'application/json',
        },
        httpsAgent,
      });

      // Datos recibidos crudos desde la respuesta
      const rawData = response.data;

      // Procesa la propiedad 'consulta', intentando parsear cada elemento si es string JSON
      let consulta = Array.isArray(rawData.consulta)
        ? rawData.consulta.map((item: any) => {
            try {
              // Si el ítem es string, intenta convertirlo a objeto JSON
              return typeof item === 'string' ? JSON.parse(item) : item;
            } catch {
              // Si no puede parsear, devuelve el ítem tal cual
              return item;
            }
          })
        : [];

      // Agrupa los resultados por número de cédula ('nuip')
      const agrupadoPorCedula: Record<string, any[]> = {};

      for (const item of consulta) {
        const cedula = item.nuip;
        if (!agrupadoPorCedula[cedula]) {
          agrupadoPorCedula[cedula] = [];
        }
        agrupadoPorCedula[cedula].push(item);
      }

      // Devuelve el resultado agrupado por cédulas
      return agrupadoPorCedula;
    } catch (error) {
      // En caso de error, lanza una excepción con un mensaje descriptivo
      throw new Error(`Error al consultar cédulas: ${error.message}`);
    }
  }
}
