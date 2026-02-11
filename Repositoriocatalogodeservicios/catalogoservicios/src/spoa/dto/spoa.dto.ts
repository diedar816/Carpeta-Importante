import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SpoaDtoNoticia {
    @ApiProperty({ example: '192.168.45.199' })
    @IsString()
    Ip: string;

    @ApiProperty({ example: '2c:41:39:a1:f8:e9' })
    @IsString()
    Mac: string;

    @ApiProperty({ example: 'pc47' })
    @IsString()
    Host: string;

    // @ApiProperty({ example: 'ConsultaWeb_WS' })
    // @IsString()
    // NombreConvenio: string;

    // @ApiProperty({ example: 'CONSULTAWEB_WS' })
    // @IsString()
    // Usuario: string;


    @ApiProperty({ example: '11001609925219990004157' })
    @IsString()
    ValorNoticiaCriminal: string;

}

export class SpoaResponseDtoNoticia {
    @ApiProperty({ example: '16276071', description: 'Identificador interno del caso en SPOA' })
    CASO_ID: string;

    @ApiProperty({ example: '11001609925219990004157', description: 'Número de noticia criminal' })
    CASO_NOTICIA: string;

    @ApiProperty({ example: 'FISCALIA 01 CORTE', description: 'Nombre del despacho judicial asignado' })
    DESPACHO: string;

    @ApiProperty({ example: 'FISCALIA DELEGADA', description: 'Descripción de la unidad judicial' })
    UNID_DESCRIPCION: string;

    @ApiProperty({ example: 'DELEGADA ANTE LA CORTE SUPREMA DE JUSTICIA', description: 'Seccional judicial' })
    UNID_SECCIONAL: string;

    @ApiProperty({ example: 'LA CALERA, CUNDINAMARCA', description: 'Dirección de la unidad' })
    UNID_DIRECCION: string;

    @ApiProperty({ example: '57 1 5702000', description: 'Teléfono de contacto de la unidad' })
    UNID_TELEFONO: string;

    @ApiProperty({ example: 'BOGOTÁ, D. C.', description: 'Departamento de la unidad judicial' })
    CASO_DEPA_UNID: string;

    @ApiProperty({ example: 'BOGOTÁ, D.C.', description: 'Municipio de la unidad judicial' })
    CASO_MUNI_UNID: string;

    @ApiProperty({ example: '18-JUN-99', description: 'Fecha de asignación del caso' })
    FECHA_ASIGNACION: string;

    @ApiProperty({ example: '4', description: 'Identificador del estado del caso' })
    CASO_ESTADO_ID: string;

    @ApiProperty({
        example: 'INACTIVO - Motivo: INHIBITORIO ATIPICIDAD CONDUCTA - Primera Instancia',
        description: 'Estado actual del caso con motivo'
    })
    CASO_ESTADO: string;

    @ApiProperty({ example: '', description: 'Indicador si el caso es reservado' })
    CASO_RESERVADO: string;

    @ApiProperty({ example: '28545', description: 'ID de la última actuación registrada' })
    ULTIMA_ACTUACION_ID: string;

    @ApiProperty({ example: 'INHIBITORIO ATIPICIDAD CONDUCTA - Primera Instancia', description: 'Detalle de la última actuación' })
    ULTIMA_ACTUACION: string;

    @ApiProperty({ example: '12/09/2000 00:00:00', description: 'Fecha de la última actuación' })
    FECHA_ULTIMA_ACTUACION: string;

    @ApiProperty({ example: '12/09/2000 10:50:37', description: 'Fecha de registro de la última actuación' })
    FECHA_REG_ULTIMA_ACTUACION: string;

    @ApiProperty({ example: 'N', enum: ['S', 'N'], description: 'Indica si el caso está conexado con otro' })
    ESTA_CONEXADO: string;

    @ApiProperty({ example: '10', description: 'Identificador de la etapa procesal' })
    CASO_ETAPA_ID: string;

    @ApiProperty({ example: 'ETAPA DE INVESTIGACION PRELIMINAR', description: 'Etapa procesal del caso' })
    CASO_ETAPA: string;

    @ApiProperty({ example: '4', description: 'Identificador de la ley aplicada' })
    CASO_LEY_ID: string;

    @ApiProperty({ example: 'LEY 600', description: 'Ley procesal aplicable' })
    CASO_LEY: string;

    @ApiProperty({ example: 'PRUEBILLAS@fiscalia.gov.co', description: 'Correo del despacho judicial' })
    DESP_CORREO: string;

    @ApiProperty({ example: 'Chocó', description: 'Departamento donde ocurrieron los hechos' })
    CASO_DEPA_HECHO: string;

    @ApiProperty({ example: '03/may/1999 00:00:00', description: 'Fecha de los hechos' })
    CASO_FECHA_HECHOS: string;

    @ApiProperty({ example: 'QUIBDO', description: 'Municipio donde ocurrieron los hechos' })
    CASO_MUNI_HECHO: string;

    @ApiProperty({
        example: 'PECULADO POR APLICACION OFICIAL DIFERENTE ART. 399 C.P.#NINGUNO#ACTIVO#SI',
        description: 'Delitos asociados al caso (separados por #)'
    })
    DELITOS: string;

    @ApiProperty({
        example: '12-SEP-00#INHIBITORIO...|13-OCT-99#ACTIVIDAD INVESTIGATIVA...',
        description: 'Historial de actuaciones (fecha#detalle separados por | )'
    })
    ACTUACIONES: string;
}
//orden

export class SpoaDtoOrden {
    @ApiProperty({ example: '192.168.45.199' })
    @IsString()
    Ip: string;

    @ApiProperty({ example: '2c:41:39:a1:f8:e9' })
    @IsString()
    Mac: string;

    @ApiProperty({ example: 'pc47' })
    @IsString()
    Host: string;

    // @ApiProperty({ example: 'ConsultaWeb_WS' })
    // @IsString()
    // NombreConvenio: string;

    // @ApiProperty({ example: 'CONSULTAWEB_WS' })
    // @IsString()
    // Usuario: string;


    @ApiProperty({ example: '11001609925219990004157' })
    @IsString()
    ValorNoticiaCriminal: string;

    @ApiProperty({ example: '11001609925219990004157' })
    @IsString()
    ValorNumeroAsignacion: string;

    @ApiProperty({ example: '11001609925219990004157' })
    @IsString()
    ValorDocumentoResponsableOt: string;

}

export class SpoaResponseDtoOrden {
    @ApiProperty({ example: '16276071', description: 'Identificador interno del caso en SPOA' })
    CASO_ID: string;

    @ApiProperty({ example: '11001609925219990004157', description: 'Número de noticia criminal' })
    CASO_NOTICIA: string;

    @ApiProperty({ example: 'FISCALIA 01 CORTE', description: 'Nombre del despacho judicial asignado' })
    DESPACHO: string;

    @ApiProperty({ example: 'FISCALIA DELEGADA', description: 'Descripción de la unidad judicial' })
    UNID_DESCRIPCION: string;

    @ApiProperty({ example: 'DELEGADA ANTE LA CORTE SUPREMA DE JUSTICIA', description: 'Seccional judicial' })
    UNID_SECCIONAL: string;

    @ApiProperty({ example: 'LA CALERA, CUNDINAMARCA', description: 'Dirección de la unidad' })
    UNID_DIRECCION: string;

    @ApiProperty({ example: '57 1 5702000', description: 'Teléfono de contacto de la unidad' })
    UNID_TELEFONO: string;

    @ApiProperty({ example: 'BOGOTÁ, D. C.', description: 'Departamento de la unidad judicial' })
    CASO_DEPA_UNID: string;

    @ApiProperty({ example: 'BOGOTÁ, D.C.', description: 'Municipio de la unidad judicial' })
    CASO_MUNI_UNID: string;

    @ApiProperty({ example: '18-JUN-99', description: 'Fecha de asignación del caso' })
    FECHA_ASIGNACION: string;

    @ApiProperty({ example: '4', description: 'Identificador del estado del caso' })
    CASO_ESTADO_ID: string;

    @ApiProperty({
        example: 'INACTIVO - Motivo: INHIBITORIO ATIPICIDAD CONDUCTA - Primera Instancia',
        description: 'Estado actual del caso con motivo'
    })
    CASO_ESTADO: string;

    @ApiProperty({ example: '', description: 'Indicador si el caso es reservado' })
    CASO_RESERVADO: string;

    @ApiProperty({ example: '28545', description: 'ID de la última actuación registrada' })
    ULTIMA_ACTUACION_ID: string;

    @ApiProperty({ example: 'INHIBITORIO ATIPICIDAD CONDUCTA - Primera Instancia', description: 'Detalle de la última actuación' })
    ULTIMA_ACTUACION: string;

    @ApiProperty({ example: '12/09/2000 00:00:00', description: 'Fecha de la última actuación' })
    FECHA_ULTIMA_ACTUACION: string;

    @ApiProperty({ example: '12/09/2000 10:50:37', description: 'Fecha de registro de la última actuación' })
    FECHA_REG_ULTIMA_ACTUACION: string;

    @ApiProperty({ example: 'N', enum: ['S', 'N'], description: 'Indica si el caso está conexado con otro' })
    ESTA_CONEXADO: string;

    @ApiProperty({ example: '10', description: 'Identificador de la etapa procesal' })
    CASO_ETAPA_ID: string;

    @ApiProperty({ example: 'ETAPA DE INVESTIGACION PRELIMINAR', description: 'Etapa procesal del caso' })
    CASO_ETAPA: string;

    @ApiProperty({ example: '4', description: 'Identificador de la ley aplicada' })
    CASO_LEY_ID: string;

    @ApiProperty({ example: 'LEY 600', description: 'Ley procesal aplicable' })
    CASO_LEY: string;

    @ApiProperty({ example: 'PRUEBILLAS@fiscalia.gov.co', description: 'Correo del despacho judicial' })
    DESP_CORREO: string;

    @ApiProperty({ example: 'Chocó', description: 'Departamento donde ocurrieron los hechos' })
    CASO_DEPA_HECHO: string;

    @ApiProperty({ example: '03/may/1999 00:00:00', description: 'Fecha de los hechos' })
    CASO_FECHA_HECHOS: string;

    @ApiProperty({ example: 'QUIBDO', description: 'Municipio donde ocurrieron los hechos' })
    CASO_MUNI_HECHO: string;

    @ApiProperty({
        example: 'PECULADO POR APLICACION OFICIAL DIFERENTE ART. 399 C.P.#NINGUNO#ACTIVO#SI',
        description: 'Delitos asociados al caso (separados por #)'
    })
    DELITOS: string;

    @ApiProperty({
        example: '12-SEP-00#INHIBITORIO...|13-OCT-99#ACTIVIDAD INVESTIGATIVA...',
        description: 'Historial de actuaciones (fecha#detalle separados por | )'
    })
    ACTUACIONES: string;
}