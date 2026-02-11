
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { SpoaDtoNoticia } from './dto/spoa.dto';
import { parseStringPromise } from 'xml2js';

@Injectable()
export class SpoaService {
    private readonly endpointUrl: string;
    private readonly userSpoa: string;
    private readonly passSpoa: string;
    private readonly nombreConvenio: string;
    private readonly userConvenio: string;

    constructor(private configService: ConfigService) {
        this.endpointUrl = this.configService.get<string>('SOAP_ENDPOINT_URL') ?? '';
        this.userSpoa = this.configService.get<string>('SOAP_USER') ?? '';
        this.passSpoa = this.configService.get<string>('SOAP_PASS') ?? '';
        this.nombreConvenio = this.configService.get<string>('SOAP_NOMBRE_CONVENIO') ?? '';
        this.userConvenio = this.configService.get<string>('SOAP_USUARIO_CONVENNIO') ?? '';
    }

    async obtenerDatosSpoa(dto: SpoaDtoNoticia): Promise<any> {
        console.log(dto);
        const xml = `
            <ConsultaConveniosWS>
            <EncabezadoConsulta>
            <Ip>${dto.Ip}</Ip>
            <Mac>${dto.Mac}</Mac>
            <Host>${dto.Host}</Host>
            <NombreConvenio>${this.nombreConvenio}</NombreConvenio>
            <Usuario>${this.userConvenio}</Usuario>
            <IdAuditoria>123456</IdAuditoria>
            </EncabezadoConsulta>
            <ParametrosConsulta>
            <Parametro>
            <Llave>caso_noticia</Llave>
            <Valor>${dto.ValorNoticiaCriminal}</Valor>
            </Parametro>
            </ParametrosConsulta>
            </ConsultaConveniosWS>
        `;

        try {
            console.log(xml);
            console.log(this.endpointUrl + '/spoaRestWebServices/convenios');
            const response = await axios.post(this.endpointUrl + '/spoaRestWebServices/convenios', xml, {
                headers: {
                    'Content-Type': 'text/xml',
                },
                auth: {
                    username: this.userSpoa,
                    password: this.passSpoa,
                },
            });


            const json = await parseStringPromise(response.data, { explicitArray: false });
            return json;

        } catch (error) {
            console.error('Error al consultar SPOA:', error.message);
            throw new Error('No se pudo obtener datos de SPOA');
        }
    }
}
