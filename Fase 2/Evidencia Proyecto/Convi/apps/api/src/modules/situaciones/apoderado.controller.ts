import {
  Controller,
  Get,
  Header,
  Inject,
  Param,
  ParseUUIDPipe,
  Query,
  Req,
} from '@nestjs/common';
import { PerfilesPermitidos } from '../../common/acceso.decorator.js';
import type { PeticionConSesion } from '../../common/sesion.guard.js';
import { ApoderadoService } from './apoderado.service.js';
@Controller('apoderado')
@PerfilesPermitidos('APODERADO')
export class ApoderadoController {
  constructor(
    @Inject(ApoderadoService) private readonly portal: ApoderadoService,
  ) {}

  @Get()
  @Header('Cache-Control', 'private, no-store')
  listar(
    @Req() p: PeticionConSesion,
    @Query() consulta: Record<string, unknown>,
  ) {
    return this.portal.listar(p.sesion, consulta);
  }

  @Get('estudiantes/:estudianteId/casos')
  @Header('Cache-Control', 'private, no-store')
  casos(
    @Req() p: PeticionConSesion,
    @Param('estudianteId', ParseUUIDPipe) estudianteId: string,
    @Query() consulta: Record<string, unknown>,
  ) {
    return this.portal.casos(p.sesion, estudianteId, consulta);
  }

  // Portal del pupilo: ficha y listas de solo lectura. Todas pasan por
  // CuentaService.operar con el estudiante, igual que sus casos.
  @Get('estudiantes/:estudianteId/resumen')
  @Header('Cache-Control', 'private, no-store')
  resumen(
    @Req() p: PeticionConSesion,
    @Param('estudianteId', ParseUUIDPipe) estudianteId: string,
  ) {
    return this.portal.resumen(p.sesion, estudianteId);
  }

  @Get('estudiantes/:estudianteId/historial')
  @Header('Cache-Control', 'private, no-store')
  historial(
    @Req() p: PeticionConSesion,
    @Param('estudianteId', ParseUUIDPipe) estudianteId: string,
    @Query() consulta: Record<string, unknown>,
  ) {
    return this.portal.historial(p.sesion, estudianteId, consulta);
  }

  @Get('estudiantes/:estudianteId/situaciones')
  @Header('Cache-Control', 'private, no-store')
  situaciones(
    @Req() p: PeticionConSesion,
    @Param('estudianteId', ParseUUIDPipe) estudianteId: string,
    @Query() consulta: Record<string, unknown>,
  ) {
    return this.portal.situaciones(p.sesion, estudianteId, consulta);
  }

  @Get('estudiantes/:estudianteId/situaciones/:situacionId')
  @Header('Cache-Control', 'private, no-store')
  situacion(
    @Req() p: PeticionConSesion,
    @Param('estudianteId', ParseUUIDPipe) estudianteId: string,
    @Param('situacionId', ParseUUIDPipe) situacionId: string,
  ) {
    return this.portal.situacion(p.sesion, estudianteId, situacionId);
  }

  @Get('estudiantes/:estudianteId/reuniones')
  @Header('Cache-Control', 'private, no-store')
  reuniones(
    @Req() p: PeticionConSesion,
    @Param('estudianteId', ParseUUIDPipe) estudianteId: string,
    @Query() consulta: Record<string, unknown>,
  ) {
    return this.portal.reuniones(p.sesion, estudianteId, consulta);
  }

  @Get('estudiantes/:estudianteId/comunicaciones')
  @Header('Cache-Control', 'private, no-store')
  comunicaciones(
    @Req() p: PeticionConSesion,
    @Param('estudianteId', ParseUUIDPipe) estudianteId: string,
    @Query() consulta: Record<string, unknown>,
  ) {
    return this.portal.comunicaciones(p.sesion, estudianteId, consulta);
  }

  @Get('estudiantes/:estudianteId/casos/:casoId')
  @Header('Cache-Control', 'private, no-store')
  detalle(
    @Req() p: PeticionConSesion,
    @Param('estudianteId', ParseUUIDPipe) estudianteId: string,
    @Param('casoId', ParseUUIDPipe) casoId: string,
    @Query() consulta: Record<string, unknown>,
  ) {
    return this.portal.detalle(p.sesion, estudianteId, casoId, consulta);
  }
}
