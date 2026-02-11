// Importa el decorador Injectable para marcar esta clase como un proveedor inyectable en NestJS
import { Injectable } from '@nestjs/common';

// Importa axios para hacer solicitudes HTTP
import axios from 'axios';

// Importa el DTO que define la estructura esperada para la consulta
import { RegistraduriadesarrolloDto } from './dto/registraduriadesarrollo.dto';

// Importa el módulo https para crear un agente que configure opciones HTTPS específicas
import * as https from 'https';

@Injectable()
export class RegistraduriadesarrolloService {
  // Método principal que consulta información usando datos recibidos en el DTO
  async consultarCedulas(data: RegistraduriadesarrolloDto): Promise<any> {
    // URL del endpoint remoto donde se realizará la consulta
    const url = 'https://busdev.fiscalia.col:7083/fgnanirestapi/v1/ani2/consulta';

    // Credenciales para autenticación básica HTTP
    const auth = {
      username: 'administrador',
      password: '123',
    };

    // Crea un agente HTTPS que no rechaza certificados no autorizados (útil para entornos con certificados autofirmados)
    const httpsAgent = new https.Agent({
      rejectUnauthorized: false,
    });

    // Construye el payload que se enviará en la petición POST
    const payload = {
      token: data.token,
      cedulas: data.cedulas,
    };

    try {
      // Realiza la petición POST a la URL con autenticación básica, headers y agente HTTPS personalizado
      const response = await axios.post(url, payload, {
        auth,
        headers: {
          'Content-Type': 'application/json',
        },
        httpsAgent,
      });

      // Datos crudos recibidos en la respuesta
      const rawData = response.data;

      // Procesa la propiedad 'consulta' del response
      // Si es un arreglo, intenta parsear cada elemento en caso de que sea un string JSON
      let consulta = Array.isArray(rawData.consulta)
        ? rawData.consulta.map((item: any) => {
            try {
              return typeof item === 'string' ? JSON.parse(item) : item;
            } catch {
              // Si no puede parsear, retorna el item tal cual
              return item;
            }
          })
        : [];

      // Agrupa los resultados por número de cédula (campo 'nuip')
      const agrupadoPorCedula: Record<string, any[]> = {};

      for (const item of consulta) {
        const cedula = item.nuip;
        if (!agrupadoPorCedula[cedula]) {
          agrupadoPorCedula[cedula] = [];
        }
        agrupadoPorCedula[cedula].push(item);
      }

      // Retorna el objeto agrupado por cédulas
      return agrupadoPorCedula;
    } catch (error) {
      // En caso de error lanza una excepción con un mensaje descriptivo
      throw new Error(`Error al consultar cédulas: ${error.message}`);
    }
  }
}
