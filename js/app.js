let sumandoExcelenciaValor = 0;
let sumandoExcelenciaSustentable = 0;

const AltaProyectos = {
  data() {
    return {
      filtroBusqueda: "",
      filtroNombreProyecto: "",
      filtroFechaSeguimiento: "",
      mostrarSugerencias: "",
      /*/////////////////////////////////////////////////////////////////////////////////VARIBLES USUARIOS Y DEPARTAMENTOS INICIO*/
      opcion: 0,
      ventana: "",
      myModal: "",
      myModalCRUD: "",
      tipo: "",
      accion: "",
      selectFuente: "",
      selectPlanta: "",
      selectArea: "",
      selectDepartamento: "",
      selectMetodologia: "",
      selectResponsable: "",
      responsables: [],
      plantas: [],
      areas: [],
      cual_documento: "",
      id_impactoAmbiental: "",
      cual_impacto_nombre: "",
      proyectoSumas: [],
      documentos_co2: [],
      documentos_impactoAmbiental: [],
      /*Alta Proyectos */
      id_actualizar: "",
      titulo_nombre_proyecto: "",
      titulo_modal: "",
      fecha_alta: "",
      nombre_proyecto: "",
      nombre_fuente: "",
      fuentes: [],
      departamentos: [],
      metodologias: [],
      checkObservadores: [],
      pilares: [],
      pilaresRelacion: [],
      allPilares: [],
      siglas: "",
      objetivos: [],
      checkMisiones: [],
      checkPilares: [],
      checkObjetivos: [],
      checkImpactoAmbiental: [],
      impactoAmbiental: [],
      impactoAmbientalSSyMA: [],
      impactoAmbientalConID: [],
      valores: [],
      valoresCheck: [],
      sumasImpactoAmbiental: [],
      selectImpactoAmbiental: "",
      misiones: [],
      allMisiones: [],
      idsPilares: [],
      idsObjetivos: [],
      proyectos: [],
      proyectoSelect: [],
      indexs_pilares: [],
      selectPilar: [],
      selectObjetivo: [],
      select_pilar: "",
      select_mision: "",
      imagenes: [],
      documentos_seguimiento: [],
      documentos_seguimiento_captura: [],
      documentos_seguimiento_financiero: [],
      documentos_co2: [],
      tons_co2: "",
      ahorro_duro: "$.00",
      ahorro_suave: "$.00",
      numero_index: 0,
      respondio: true, //utilizo para cambiar el css si no repondio en altas
      objetivo_estrategico: false,
      presupuestado: false,
      colorPresupuestado: false,
      mesesPresupuestados: [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
      ],
      existeImagenSeleccionada: false,
      existeImagenSeleccionadaSeguimiento: false,
      existeImagenSeleccionadaCO2: false,
      existeDocumentoSeleccionadoImpacto: false,
      actualizar_proyecto: false,
      ultimo_proyecto_actualizado_o_creado: "",
      idsCheckImpacto: [],
      selectEmisiones: [],
      impactosConDatos: [],
      new_proyect_anio: "",
      mesDinamico: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      cantidadMeses: 0,
      idsPlanMesual: [],
      AnioXMes: [],
      MesXAnio: [],
      select_anios_por_mes: "",
      inputValorMensualCO: [],
      inputValorMensualAD: [],
      inputValorMensualAS: [],
      flagEditCOMes: "",
      flagEditAhorroDuroMes: "",
      flagEditAhorroSuaveMes: "",
      aplicarNA: false,

      /*Planta*/ /*Área*/ /*Departamento*/ nueva: "",
      nuevoNombre: "",
      eliminar: "",
      /*Responsable*/
      nuevoResponsable: false,
      actualizarResponsable: false,
      nombre: "",
      numero_nomina: "",
      correo: "",
      telefono: "",
      financiero: false,
      responsableID: [],
      random: "",
      /*Impacto Ambiental */
      //general
      id: "", // utilizado y reseteado despues de usar.
      /*Variabes Estandares co2*/
      estandares: [],
      cantidad: "",
      unidadMedida: "",
      descripcionCa: "",
      descripcionUM: "",

      //Ahorro que pone el financiero
      ahorroFinanciero: [],
      ahorrosMexMesFinanciero: [],
      //NO LA ESTAS USANDO
      //ahorro_mes_financiero: [],
      //isEditMode: false,
      /*id_proyecto: 0,
      anio: null,
      mes: '',*/

      /*ACTUALIZAR MISIONES LIGADAS A PILARES */
      misionLigada: "",
      n_mision: "",
      id_mision_ligada: "",
      pilar: "",
      objetivos_ligados: "",
      //whoPerson: '<?php echo $_SESSION["acceso"]; ?>',
      /*SEGUIMIENTO DE PROYECTO*/
      mesProyecto: 0,
      anioProyecto: 0,
      id_proyecto: "",
      arregloID: [],
      columnaImpactoAmbiental: [],
      actualizatabla: false,
      fecha_desde: "",
      fecha_hasta: "",
      input_tons_co2: 0.00,
      datos: [],
      input_ahorro_duro: "",
      input_ahorro_suave: "",
      actualizar: 0,
      inputImpactoAmbiental: [],
      inputImpactoAmbientalInicial: [],
      seguimientos: 0,
      idsInputImpactoAmbiental: [],
      login: false,
      months: [
        "Enero",
        "Febrero",
        "Marzo",
        "Abril",
        "Mayo",
        "Junio",
        "Julio",
        "Agosto",
        "Septiembre",
        "Octubre",
        "Noviembre",
        "Diciembre",
      ],
      years: [
        2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031,
        2032, 2033, 2034, 2035, 2036, 2037, 2038, 2039, 2040, 2041, 2042, 2043,
        2044, 2045, 2046, 2047, 2048, 2049, 2050,
      ],
      mes_select: 1,
      anio_select: "",
      seguimiento_status: true,
      sinImpacto: "",
      sumaCO2: 0,
      sumaAhorroDuro: 0,
      sumaAhorroSuave: 0,
      sumaColumnasImpacto: [],
      todosSeguimientos: [],
      mostrarHeader: true,
      sumasGenerandoValor: [],
      sumarSoloUnaVez: 0,
      SumaValorEx: 0,
      SumaSustentableEx: 0,
      myModalSeguimiento: "",
      myModalCO2: "",
      myModalImpacto: "",
      myModalStatus: "",
      nombre_de_descarga: "",
      plan_actualizar: "",
      inputValorPlan: [],
      inputProyectosMes: [],
      valoresPlan: [],
      sumaPlan: 0,
      sumaProyectos: 0,
      sumaTotales: 0,
      meta: 0,
      metaPres: 0, //es para sacar el porcentaje del prestamos acumulado anual
      selleva: 0,
      sumaReales: "$0.00",
      SumNumReales: 0,
      nombre_del_proyecto: "",
      correo_proyecto: "",
      ahorroMesFinanzas: [],
      editarMesFinanzas: "",
      idsProyectosXAnioSelect: [],
      ultimoColor: "Amarillo",
      totalSumaPersonalizada: 0,

      /* ultimoGuionFolio:[], */
      /*GENERANDO VALOR*/
      select_anio_generando_valor: "",
      sumaClienteValor: "",
      sumaClienteSustentable: "",

      sumaExcelenciaValor: "",
      sumaExcelenciaSustentable: "",

      sumaCapitalHumanoValor: "",
      sumaCapitalHumanoSustentable: "",

      sumaInvestigacionDesarrolloValor: "",
      sumaInvestigacionDesarrolloSustentable: "",

      sumaGeneralValor: "",
      sumaGeneralSustentable: "",
      sumaValoresGonher: "",
      //Calendario
      motivo_rechazo: "",
      select_anio_calendario: "",
      select_planta_calendario: "",
      proyectosDatosCalendario: [],
      proyectosXanioCalendario: [],
      cantidadMesesRegistrados: [],
      calendarioSumaXMesAnio: [],
      datosFinancieros: [],
      inputTotalReal: [],
      checkValidar: [],
      cantidadDocumentos: [],
      id_proyecto_rechazo: "",
      mes_rechazo: "",
      sumaPres: "",
      plan_mes_mes_por_proyecto: [],
      ahorro_co2_mes_por_proyecto: [],
      ahorro_co2_mes_mes: [],
      fechaAltaProyecto: "",
      hayDatos: false,
      mesesCapturadoYSumaXProyecto: [],
      proyectosSeleccionados: [],
      globalAhorroDuroAnual: "",
      globalAhorroDuroAnualNumerico: [],
      todosRegistrosProyectosAnual: [],

      //////////////////////SYMA ASPECTOS AMBINETALES
      isEditMode: false,
      tablaAspectos: [],
      aspecto: "",
      unidad: "",
      alcance: "",
      requisito: "",
      impacto: "",
      ciclo: "",
      entradas_salidas: "",
      clasificacion: "",
      CO2: "",
      CH4: "",
      NO2: "",
      CO2CO2e: "",
      CH4CO2e: "",
      N2OCO2e: "",
      e_s: "",
      bloqueado: false,
      ciclos: [],
      es: [],
      unidades: [],
      clasificaciones: [],
      entradas: [],
      nombres: [],
      impactos: [],
      requisitos: [],
      //text area Requisito Legal Asociado.
      requisito: "",
      mostrarListaRequisitos: false,
      requisitosFiltrados: [],

      //////////CALCULADORES FE COMBUSTIBLES
      //TABLA COMBUSTBLES ENERGETICOS
      mostrarDetalle: false,

      // TABLA COMBUSTIBLES
      combustibles: [],
      factoresCombustibles: [],

      // ============================
      // TABLA EMISIONES EQUIVALENTES (parte inferior derecha)
      // ============================
      emisionesEquivalentesElectricidad: {
        multiplicarDAxFE: 0, // calculado, pero lo dejo como input editable
        unidad: "TON CO2 E",
        convertirFEa: 0, // input
        unidadFE: "",
        factorEmision: 0.444, // input
        unidadFactor: "tCO2/MWH",
      },

      // ============================
      // TABLA ENERGÉTICOS
      // ============================
      energeticos: {
        electricidad: {
          // Energético
          nombre: "Electricidad",

          // Cantidad a convertir
          cantidad: 1.0,

          // Unidades de la cantidad
          unidad: "KWH",

          // Factor de emisión
          factorEmision: 0.444,

          // Unidad del factor de emisión
          unidadFactor: "tCO₂/MWH",

          // Total calculado
          totalTCO2e: 0.000444,

          // Referencia / Fuente Oficial
          fuente:
            "Factor de Emisión del Sistema Eléctrico Nacional (SEN), SEMARNAT/SENER, utilizado para COA-RENE 2026",
        },
      },

      //FACTORES DE CONVERSION
      factoresConversion: [],

      factorConversion: {
        id: null,
        unidad: "",
        unidad_medida: "",
        valor: "",
        um_poder_calorifico: "",
      },
      factoresConversion: [],
      factorEditando: null,
      factorOriginal: null,
      nuevo: true,
      filasImpactosNuevos: [
        {
          diagrama: "",
          tipo: "",
          concepto: "",
          alcance: "",
          cantidad: 0,
          um: "",
          tco2: 0,
          referencia: "",
        },
      ],
      //Impactos Ambientales
      mostrarListaEAD: false,
      filtroEAD: "",
      catalogoProyectosEAD: [],
      emisiones_aspectos_ambientales_proyecto_ead: [
        {
          id: null,
          id_eads: null,
          diagrama: "",
          tipo: "",
          concepto: "",
          alcance: "",
          cantidad: 0,
          um: "",
          co2: 0,
          referencia: "",
        },
      ],
      banderaImpactoGuardado: false,
      catalogoImpactosAmbientalesEAD: [],
      catalogoImpactosAmbientalesOTS: [],
      calculadoraFeCombustibles: [],
      factoresConversion: [],
      catalogoUnidadesOTS: [],
      catalogoImpactosAmbientalesOTSCompleto: [],
      alcanceAyudaVisible: false,
      textoAyudaAlcance: "",
      nombre_indicador: "",
      filaAyudaActiva: null,
    };
  },
  mounted() {
    //  this.consultarUsuarios()
    this.whoWindows();
    /* this.consultarProyectos()
        this.consultarSumaProyectos()
        this.tomarAnioActual() */
  },
  watch: {
    emisiones_aspectos_ambientales_proyecto_ead: {
      deep: true,
      handler(impactos) {
        if (!Array.isArray(impactos)) return;

        try {
          impactos.forEach((impacto) => {
            if (!impacto) return;

            const concepto = impacto.concepto;

            if (
              concepto === "" ||
              concepto === null ||
              concepto === undefined
            ) {
              if (impacto.um !== "") impacto.um = "";

              if (impacto.referencia !== "") impacto.referencia = "";

              return;
            }

            const existeEnFe =
              this.umConceptoFe &&
              Object.prototype.hasOwnProperty.call(this.umConceptoFe, concepto);

            if (existeEnFe) {
              const datos = this.umConceptoFe[concepto];
              const um = datos?.da_um ?? "";
              const referencia = datos?.fuente_oficial ?? "";

              if (impacto.um !== um) impacto.um = um;
              if (impacto.referencia !== referencia)
                impacto.referencia = referencia;

              const tco2e = this.calculartco2(impacto);
              if (
                tco2e !== null &&
                tco2e !== undefined &&
                impacto.co2 !== tco2e
              ) {
                impacto.co2 = tco2e;
              }
            } else if (
              this.umConceptoImpactoAmbiental &&
              Object.prototype.hasOwnProperty.call(
                this.umConceptoImpactoAmbiental,
                concepto,
              )
            ) {
              const um = this.umConceptoImpactoAmbiental[concepto];

              if (impacto.um !== um) impacto.um = um;
            }
          });
        } catch (error) {
          console.error("Error en el watcher de impactos: ", error);
        }
      },
      valoresFactoresConversion(nuevosValores, valoresAnteriores) {
        this.ejecutarOperaciones();
      },
      nombre_proyecto(nuevoValor) {
        this.nombre_indicador = nuevoValor;
      },
    },
  },
  computed: {
    proyectosFiltradosEAD() {
      let busqueda = (this.filtroEAD || "").toLowerCase();

      let lista = (this.catalogoProyectosEAD || []).filter(
        (p) =>
          p.nombre_indicador &&
          p.nombre_indicador.toLowerCase().includes(busqueda),
      );

      let idsCargadosEnOpex = [];
      this.proyectos.forEach((opex) => {
        if (opex.id_eads) {
          try {
            let ids = JSON.parse(opex.id_eads);
            if (Array.isArray(ids)) {
              idsCargadosEnOpex.push(...ids.map(Number));
            }
          } catch (e) {}
        }
      });

      lista = lista.map((p) => {
        let estaCargado = false;

        if (
          p.ids_impactos !== null &&
          p.ids_impactos !== undefined &&
          p.ids_impactos !== ""
        ) {
          let idsDeEsteProyecto = String(p.ids_impactos)
            .split(",")
            .map((id) => Number(id.trim()))
            .filter((id) => !isNaN(id) && id > 0);

          estaCargado = idsDeEsteProyecto.some((id) =>
            idsCargadosEnOpex.includes(id),
          );
        }

        return { ...p, cargado: estaCargado };
      });

      return lista.sort((a, b) =>
        a.cargado === b.cargado ? 0 : a.cargado ? 1 : -1,
      );
    },
    umConceptoFe() {
      return this.calculadoraFeCombustibles.reduce((resultado, item) => {
        resultado[item.combustible_energetico] = {
          da_um: item.da_um,
          fuente_oficial: item.fuente_oficial,
        };
        return resultado;
      }, {});
    },
    umConceptoImpactoAmbiental() {
      return this.catalogoImpactosAmbientalesOTS.reduce((resultado, item) => {
        const conceptoEncontrado =
          this.catalogoImpactosAmbientalesOTSCompleto.find((itemCompleto) =>
            itemCompleto.nombre.toLowerCase().startsWith(item.toLowerCase()),
          );
        if (conceptoEncontrado) {
          resultado[item] = conceptoEncontrado.unidad;
        }
        return resultado;
      }, {});
    },
    totalCo2Sumar() {
      return this.emisiones_aspectos_ambientales_proyecto_ead.reduce(
        (total, impacto) => {
          return total + (parseFloat(impacto.co2) || 0);
        },
        0,
      );
    },
    proyectosSugeridos() {
      if (!this.filtroNombreProyecto) {
        return [];
      }

      const busqueda = this.filtroNombreProyecto.toLowerCase();

      return this.proyectoSelect.filter((p) => {
        return (
          p.nombre_proyecto &&
          p.nombre_proyecto.toLowerCase().includes(busqueda)
        );
      });
    },
    proyectosFiltrados() {
      if (!this.filasImpactosNuevos) {
        return this.proyectos;
      }

      const busqueda = this.filtroBusqueda.toLowerCase();

      return this.proyectos.filter((p) => {
        return (
          (p.nombre_proyecto &&
            p.nombre_proyecto.toLowerCase().includes(busqueda)) ||
          (p.folio && p.folio.toLowerCase().includes(busqueda)) ||
          (p.planta && p.planta.toLowerCase().includes(busqueda)) ||
          (p.area && p.area.toLowerCase().includes(busqueda)) ||
          (p.departamento && p.departamento.toLowerCase().includes(busqueda)) ||
          (p.responsable && p.responsable.toLowerCase().includes(busqueda)) ||
          (p.status_seguimiento &&
            p.status_seguimiento.toLowerCase().includes(busqueda))
        );
      });
    },
    proyectosSeguimientoFiltrados() {
      if (!this.filtroNombreProyecto) {
        return this.proyectoSelect;
      }

      const busqueda = this.filtroNombreProyecto.toLowerCase();

      return this.proyectoSelect.filter((p) => {
        return (
          p.nombre_proyecto &&
          p.nombre_proyecto.toLowerCase().includes(busqueda)
        );
      });
    },
    valoresFactoresConversion() {
      return this.factoresConversion.map((factor) => factor.valor);
    },
    // Total tCO2e por combustible: cantidad -> GJ -> emisiones -> tCO2e
    /* totalPorCombustible() {
        const calc = (c) => {
          const gj = c.cantidad * c.convertirDAa * c.convertirPCa; // energía en GJ
          const co2e = gj * c.co2GJ * c.pcgCO2;
          const ch4e = gj * c.ch4GJ * c.pcgCH4;
          const n2oe = gj * c.n2oGJ * c.pcgN2O;
          return co2e + ch4e + n2oe;
        };

        return {
          gasolina: calc(this.combustibles.gasolina),
          diesel: calc(this.combustibles.diesel),
          gasNatural: calc(this.combustibles.gasNatural)
        };
      },

      totalGeneralCombustibles() {
        const t = this.totalPorCombustible;
        return t.gasolina + t.diesel + t.gasNatural;
      },

      totalElectricidad() {
        const e = this.emisionesEquivalentesElectricidad;
        return this.energeticos.electricidad.cantidad * e.factorEmision;
      } */
  },
  methods: {
    limpiarFiltrosAltas() {
      this.filtroBusqueda = "";

      this.consultarProyectos();
    },
    seleccionarProyectoDeSugerencia(proyecto) {
      this.id_proyecto = proyecto.id;

      this.filtroNombreProyecto = proyecto.nombre_proyecto;

      this.mostrarSugerencias = false;

      this.verificarSesion();

      this.consultarImpactoAmbieltalXProyectoID();
    },
    ocultarSugerencias() {
      setTimeout(() => {
        this.mostrarSugerencias = false;
      }, 200);
    },
    coincideFechaSeguimiento(proyecto) {
      if (!this.filtroFechaSeguimiento) return true;

      const busqueda = this.filtroFechaSeguimiento.toLowerCase();

      const mesNombre = this.mostrandoMes(proyecto.mes)
        ? this.mostrandoMes(proyecto.mes).toLowerCase()
        : "";
      const anio = String(proyecto.anio);
      const fecha = `${mesNombre} ${anio}`;

      return fecha.includes(busqueda);
    },
    parseJSONSeguro(valor) {
      if (!valor) return [];
      if (Array.isArray(valor)) return valor;
      try {
        let p = JSON.parse(valor);
        return Array.isArray(p) ? p : [p];
      } catch (e) {
        return [valor];
      }
    },
    bloquerDesbloquear() {
      this.bloqueado = !this.bloqueado;
    },
    verificarSesion() {
      axios
        .get("verificarSesion.php", {})
        .then((response) => {
          if (response.data.success === true) {
            console.log("Sesión activa");
          }
        })
        .catch((error) => {
          console.log("Error :-(" + error);
          window.location.href = "index.php?cerrar=1";
        });
    },

    whoWindows() {
      axios
        .get("access.php", {})
        .then((response) => {
          // Código a ejecutar cuando la solicitud sea exitosa
          if (response.data.success) {
            this.whoPerson = response.data.acceso;
            console.log("Tipo de acceso:", this.whoPerson);

            if (this.whoPerson == "SymaUser") {
              this.opcion = 7;
              this.ventana = "Impactos Ambientales";
              this.consultarImpactoAmbientalSSyMA();
            } else {
              this.opcion = 2;
              this.ventana = "Altas";
              this.consultarProyectos();
              this.consultarSumaProyectos();
            }
            this.tomarAnioActual();
          } else {
            console.warn(response.data.mensaje);
            // Opcional: redirigir al login
            // window.location.href = 'login.php';
          }
        })
        .catch((error) => {
          console.log("Error :-(" + error);
        });
    },
    toggleDiv() {
      this.showDiv = !this.showDiv;
      console.log(this.showDiv);
    },

    abrirModalSyma(queHace, index) {
      console.log("Que hace:", queHace, "Quien: ", index);

      this.verificarSesion();
      ////Reseteo variables
      this.aspecto = "";
      this.unidad = "";
      this.clasificacion = "";
      this.ciclo = "";
      this.entradas_salidas = "";
      this.impacto = "";
      this.requisito = "";
      this.alcance = "";
      this.CO2 = "";
      this.CH4 = "";
      this.NO2 = "";
      this.CO2CO2e = "";
      this.CH4CO2e = "";
      this.N2OCO2e = "";
      this.e_s = "";
      if (queHace == "Crear") {
        this.isEditMode = false;

        this.myModal = new bootstrap.Modal(
          document.getElementById("modalAspectosSyma"),
        );
        this.myModal.show();
      } else if (queHace == "Editar") {
        var miImpacto = this.impactoAmbientalSSyMA[index];
        console.log("miImpacto", miImpacto);
        this.id = miImpacto.id;
        this.isEditMode = true;

        this.aspecto = miImpacto.nombre;
        this.unidad = miImpacto.unidad;
        this.alcance = miImpacto.alcance;
        this.requisito = miImpacto.requisito;
        this.impacto = miImpacto.impacto;
        this.ciclo = miImpacto.ciclo;
        this.entradas_salidas = miImpacto.entradas_salidas;
        this.clasificacion = miImpacto.clasificacion;
        this.CO2 = miImpacto.CO2;
        this.CH4 = miImpacto.CH4;
        this.NO2 = miImpacto.NO2;
        this.CO2CO2e = miImpacto.CO2CO2e;
        this.CH4CO2e = miImpacto.CH4CO2e;
        this.N2OCO2e = miImpacto.N2OCO2e;
        this.e_s = miImpacto.e_s;

        this.myModal = new bootstrap.Modal(
          document.getElementById("modalAspectosSyma"),
        );
        this.myModal.show();
      } /* else if(queHace == 'Eliminar'){
        console.log(queHace)
        var miImpacto = this.impactoAmbiental[index]
        this.id = miImpacto.id
        console.log("id", this.id)

        this.eliminarImpactoAmbiental()
      } */
    },
    /* agregarAspecto(){
      console.log("HOLAAAAAAAAAAAA")
      this.tablaAspectos.push({
        aspecto: this.aspecto,
        unidad: this.unidad,
        clasificacion: this.clasificacion,
        ciclo: this.ciclo,
        entradas_salidas: this.entradas_salidas,
        impacto: this.impacto,
        requisito: this.requisito,
        alcance: this.alcance,
        CO2: this.CO2,
        CH4: this.CH4,
        NO2: this.NO2,
        CO2CO2e: this.CO2CO2e,
        CH4CO2e: this.CH4CO2e,
        N2OCO2e: this.N2OCO2e,
      });//////////^^^<<<TEMPORAL  Este solo lo asigna al arreglo para poder mostrarlo en la tabla, luego lo harás por medio de consulta 

      /////ENVIAR POR AXIOS V V V
      axios.post('impactoAmbientalController.php', {
        aspecto: this.aspecto,
        unidad: this.unidad,
        clasificacion: this.clasificacion,
        ciclo: this.ciclo,
        entradas_salidas: this.entradas_salidas,
        impacto: this.impacto,
        requisito: this.requisito,
        alcance: this.alcance,
        CO2: this.CO2,
        CH4: this.CH4,
        NO2: this.NO2,
        CO2CO2e: this.CO2CO2e,
        CH4CO2e: this.CH4CO2e,
        N2OCO2e: this.N2OCO2e,
      })
      .then(res => {
        console.log("Guardado correctamente");
      })
      .catch(err => {
        console.log(err);
      });//////////// ^ ^ ^ TE FALTA CREAR ARCHIVO PHP PARA GUARDAR ESTO EN LA BD, AGREGA VALIDACIONES EN THEN



      // LIMPIAR VARIABLES
      this.aspecto = "";
      this.unidad = "";
      this.clasificacion = "";
      this.ciclo = "";
      this.entradas_salidas = "";
      this.impacto = "";
      this.requisito = "";
      this.alcance = "";
      this.CO2 = "";
      this.CH4 = "";
      this.NO2 = "";
      this.CO2CO2e = "";
      this.CH4CO2e = "";
      this.N2OCO2e = "";
    }, */
    proyectoSeleccionado() {
      if (this.id_proyecto === "") {
        this.consultarProyectos();
      } else {
        if (this.whoPerson != "Admin") {
          this.id_proyecto = "";
          this.consultarProyectos();
        } else {
          let proyectoEncontrado = this.proyectoSelect.find(
            (p) => p.id === this.id_proyecto,
          );

          if (proyectoEncontrado) {
            this.filtroBusqueda = proyectoEncontrado.nombre_proyecto;

            console.log("Filtrando automáticamente por:", this.filtroBusqueda);
          }
        }
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR PROYECTOS*/
    consultarProyectos() {
      plan_actualizar = ""; //solo la reseteo
      axios
        .get("proyectosController.php", {})
        .then((response) => {
          console.log("consultar proyectos", response.data);
          if (response.data[0][1] == true) {
            if (response.data[0][0].length > 0) {
              let ultimoColor = "Amarillo";
              response.data[0][0].forEach((x) => {
                let numerito = this.obtenerLastNum(x.folio);
                if (numerito == "#1") {
                  if (ultimoColor == "Amarillo") {
                    ultimoColor = "Roja";
                  } else {
                    ultimoColor = "Amarillo";
                  }
                  x.colorcito = ultimoColor;
                } else {
                  x.colorcito = ultimoColor;
                }
              });
              this.proyectos = response.data[0][0];
              this.proyectoSelect = response.data[0][0];
            } else {
              this.proyectos = [];
              this.proyectoSelect = [];
            }
          } else {
            console.log(
              "La consulta de proyectos no se realizo correctamente.",
            );
          }
        })
        .catch((error) => {
          console.log("Error :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR PROYECTOS*/
    consultarCalendarioProyectos() {
      this.proyectosSeleccionados = [];
      this.ahorro_co2_mes_mes = [];
      this.plan_actualizar = "";
      this.documentos_seguimiento_financiero = [];
      axios
        .get("proyectosController.php", {
          params: {
            accion: "calendario",
            anio: this.select_anio_calendario, //añoooo
            planta: this.select_planta_calendario,
          },
        })
        .then((response) => {
          console.log("ProyectosCalendario", response.data);
          if (response.data[0][1] == true && response.data[0][3]) {
            this.proyectosDatosCalendario = response.data[0][0];
            this.proyectosXanioCalendario = response.data[0][2];
            this.cantidadMesesRegistrados = response.data[0][4];
            this.calendarioSumaXMesAnio = response.data[0][6];
            var suma = 0;
            this.selleva = 0;
            for (let i = 1; i <= 12; i++) {
              this.ahorroMesFinanzas[i - 1] = 0;
              if (this.calendarioSumaXMesAnio.sumas_ahorro_duro[i]) {
                //console.log(this.calendarioSumaXMesAnio.sumas_ahorro_duro[i])
                suma += parseFloat(
                  this.calendarioSumaXMesAnio.sumas_ahorro_duro[i].replace(
                    /[$,]/g,
                    "",
                  ),
                );
              }
            }
            this.selleva = suma;
            //console.log("SE LLEVA",this.selleva)
            this.sumaTotales =
              "$" +
              suma.toLocaleString("es-MX", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              });
            // this.sumaPres = "$"+parseFloat(suma).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2, });

            // this.sumaPlan = "$"+parseFloat(suma).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2, });
            //aquu

            this.consultarPlan(); //Se consultara siempre
            if (this.select_anio_calendario >= 2025) {
              console.log("nueva modalidad");
              this.consultarPlanNuevoModalidad();
            }
            this.consultarValidacion();

            //////////////////////////////
            // Suponiendo que `this.proyectosDatosCalendario` contiene la respuesta que has mostrado
            const proyectosDatosCalendario = response.data[0][0];
            // Crear un objeto para almacenar las sumas por proyecto
            const sumaPorProyecto = {};
            // Iterar sobre cada proyecto
            proyectosDatosCalendario.forEach((proyecto) => {
              const { mes, tons_co2 } = proyecto;
              // Convertir tons_co2 a un número
              const tonsNumerico = parseFloat(tons_co2);
              // Si el proyectoID no existe en el objeto, inicializarlo
              if (!sumaPorProyecto[mes]) {
                sumaPorProyecto[mes] = {
                  mes,
                  suma: 0,
                };
              }
              // Sumar el tons_co2
              sumaPorProyecto[mes].suma += tonsNumerico;
            });

            // Convertir el objeto a un array para facilitar su uso
            const resultadoFinal = Object.values(sumaPorProyecto).map(
              (item) => ({
                mes: item.mes,
                suma: item.suma.toFixed(2), // Limitar a dos decimales
              }),
            );
            // Mostrar el resultado

            console.log("SUMA TOTAL DE CO2 POR PROYECTO", resultadoFinal);
            this.ahorro_co2_mes_mes = resultadoFinal;
            /////////////////////////////

            this.cantidadDocumentos = [];
            let idsProyectosXAnioSelect = [];
            for (var i = 0; i < this.proyectosXanioCalendario.length; i++) {
              this.buscarDocumentos(
                "Estatus",
                this.proyectosXanioCalendario[i].id,
              );
              idsProyectosXAnioSelect.push(this.proyectosXanioCalendario[i].id);
            }
            this.idsProyectosXAnioSelect = idsProyectosXAnioSelect;
            console.log("ID DEL PROYETO ES", this.idsProyectosXAnioSelect);
            this.consultarAhorro();
            this.consultarMesesCapturadosYsumaXProyecto();
          } else {
            console.log(
              "En la consulta calendario total por proyecto, no se logro",
            );
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },

    consultasGlobales() {
      axios
        .get("proyectosController.php", {
          params: {
            accion: "consulta Global",
            anio: this.select_anio_calendario,
          },
        })
        .then((respuesta) => {
          console.info("respuesta:", respuesta);
          this.todosRegistrosProyectosAnual = respuesta.data[0][0];
          this.globalAhorroDuroAnual =
            respuesta.data[0][2].global_anual_ahorro_duro;
          this.globalAhorroDuroAnualNumerico =
            parseFloat(
              String(this.globalAhorroDuroAnual).replace(/[$,]/g, ""),
            ) || 0;
          this.sumaTotalPersonalizada();
        })
        .catch((e) => {
          console.log("Error en axios", e);
        });
    },

    consultarMesesCapturadosYsumaXProyecto() {
      axios
        .get("impactoAmbientalProyectoController.php", {
          params: {
            accion: "ConsultarCapturasProyecto",
            idsProyectos: this.idsProyectosXAnioSelect,
          },
        })
        .then((response) => {
          let resultado = response.data[0][0];
          console.log("RespuestaCapturados: ", resultado);
          for (let idProyecto in resultado) {
            let sumaTotal = resultado[idProyecto].sumaTotal;
            resultado[idProyecto].sumaTotal = parseFloat(
              sumaTotal.toFixed(2),
            ).toLocaleString("es-MX", { style: "currency", currency: "MXN" });
          }
          console.log("Respuesta formateada: ", resultado);
          this.mesesCapturadoYSumaXProyecto = resultado;
        })
        .catch((error) => {
          console.log("Error axios", error);
        });
    },
    retornandoMesesCapturados(idProyecto) {
      let result = this.mesesCapturadoYSumaXProyecto[idProyecto];
      // Verifica si el proyecto existe y tiene la propiedad 'mesesCapturados'
      if (result) {
        return result.mesesCapturados + "/12"; // Retorna la cantidad de meses capturados
      } else {
        return ""; // Si no existe o no tiene la propiedad, retorna 0
      }
    },
    retornandoSumaTotalCapturada(idProyecto) {
      if (this.mesesCapturadoYSumaXProyecto.length <= 0) {
        return "Sumando..";
      } else {
        let result = this.mesesCapturadoYSumaXProyecto[idProyecto];
        // Verifica si el proyecto existe y tiene la propiedad 'mesesCapturados'
        if (result) {
          return result.sumaTotal; // Retorna la cantidad de meses capturados
        } else {
          return "$0.00"; // Si no existe o no tiene la propiedad, retorna 0
        }
      }
    },
    /*Ahorro por financiero boton guardar y actualizar
    guardarEdicion() {

      if (this.isEditMode) {
        // Lógica para guardar (si es necesario)
        console.log('Guardado:', this.ahorro_mes_financiero);
      } else {
        // Cambiar a modo edición después de guardar
        console.log('Valor guardado, ahora puedes editar.');
      }
      this.isEditMode = !this.isEditMode; // Cambiar entre modo edición y guardar
    },*/

    guardarAhorro(id_proyecto, mes) {
      let input = document.getElementById(id_proyecto + "-" + mes);
      ahorroFinanciero = input.value;
      ahorroFinanciero = this.desformatearValor(ahorroFinanciero);
      ahorroFinanciero = parseFloat(ahorroFinanciero).toFixed(3);

      console.log("Id del proyecto: ", id_proyecto);
      console.log("Año del proyecto: ", this.select_anio_calendario);

      console.log("Mes del proyecto: ", mes);
      console.log("Ahorro del proyecto: ", ahorroFinanciero);

      axios
        .post("ahorroFinancieroController.php", {
          id_proyecto: id_proyecto,
          select_anio_calendario: this.select_anio_calendario,
          mes: mes,
          ahorroFinanciero: ahorroFinanciero,
        })
        .then((response) => {
          console.log("Response:", response.data);
          this.editarMesFinanzas = "";
          this.consultarAhorro();
          // Volver a escribir el valor formateado en el input
          //input.value = this.formatoValorApesos(ahorroFinanciero);
        })
        .catch((error) => {
          console.log("Algo salio muy mal :-( ", error);
        });
    },
    consultarDatoSumaPersonalizada() {
      this.cargando = true;
      axios
        .get("sumaPersonalizadaController.php", {
          params: {
            anio: this.select_anio_calendario,
            planta: this.select_planta_calendario,
          },
        })
        .then((response) => {
          console.log(
            "Respuesta del controlador de suma personalizada:",
            response,
          );

          if (response.data.success) {
            const datos = response.data.datos || [];
            let proyectos = [];

            datos.forEach((item) => {
              if (item.selected_projects) {
                const parsed = JSON.parse(item.selected_projects);
                if (Array.isArray(parsed)) {
                  proyectos = proyectos.concat(parsed);
                } else {
                  proyectos.push(parsed);
                }
              }
            });

            this.proyectosSeleccionados = proyectos;
          } else {
            console.warn(
              "La consulta no se realizó correctamente.",
              response.data,
            );
            this.proyectosSeleccionados = [];
          }
        })
        .catch((error) => {
          console.error("Error al consultar suma personalizada:", error);
          this.$toast?.error?.("No se pudo consultar la suma personalizada"); // si usas toasts
        })
        .finally(() => {
          this.cargando = false;
        });
    },

    guardarDatoSumaPersonalizada(planta, idProyecto) {
      let tomaPlanta = "";
      if (this.select_planta_calendario == "") {
        tomaPlanta = planta;
      } else if (this.select_planta_calendario != "") {
        tomaPlanta = this.select_planta_calendario;
      }
      console.log(
        "Planta de proyecto:",
        tomaPlanta,
        "ID Proyecto:",
        idProyecto,
        "Año del calendario",
        this.select_anio_calendario,
      );
      axios
        .post("sumaPersonalizadaController.php", {
          anio: this.select_anio_calendario,
          planta: tomaPlanta,
          idProyecto: idProyecto,
        })
        .then((response) => {
          const data = response.data;
          console.log("Respuesta del controlador de suma personalizada:", data);
          if (data.success === "agregado" || data.success === "eliminado") {
            console.log("Proyecto agregado/eliminado correctamente.");
            this.consultasGlobales();
          } else {
            console.error("Error al guardar:", data.mensaje || data.success);
          }
        })
        .catch((error) => {
          console.error(
            "Error en la petición:",
            error.response?.data || error.message,
          );
        });
    },

    //////////////////////////////////////////////Consulta Ahorro
    consultarAhorro() {
      axios
        .get("ahorroFinancieroController.php", {
          params: {
            anio: this.select_anio_calendario,
          },
        })
        .then((response) => {
          console.log("ESTOO LLEGA DE MI CONTROLADOR: ", response.data[0]);
          this.ahorrosMexMesFinanciero = response.data[0];

          if (this.ahorrosMexMesFinanciero.length > 0) {
            this.inputTotalReal = [];
            console.log("MesxMesFinanzas");
            let sumaMensual = [];
            for (let i = 1; i <= 12; i++) {
              let sumaMes = response.data[0]
                .filter((item) => item.mes == i)
                .reduce(
                  (total, actual) => total + parseFloat(actual.valor || 0),
                  0,
                );
              sumaMensual[i - 1] = this.formatoValorApesos(sumaMes);
            }
            this.inputTotalReal = sumaMensual;
            //console.log("sumaMensual",sumaMensual)
          }

          /*if (response.data[0][1] == true) {
          this.proyectoSumas = response.data[0][0]
        } else {
          alert("En la consulta sumar total por proyecto, no se logro")
        }*/
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    // Métodos de suma personalizada
    parseMoney(valor) {
      return Number(valor.replace("$", "").replace(/,/g, "")) || 0;
    },

    sumaPersonalizadaPorMes(mes) {
      let total = 0;
      const anioSeleccionado = Number(this.select_anio_calendario);
      this.proyectosSeleccionados.forEach((id) => {
        const proyecto = this.mesesCapturadoYSumaXProyecto[id];
        if (!proyecto) return;
        const registroMes = proyecto.registros.find(
          (r) => r.mes === mes && r.anio === anioSeleccionado,
        );
        if (registroMes) {
          total += this.parseMoney(registroMes.ahorroDuro);
        }
      });
      return total.toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN",
      });
    },
    sumaTotalPersonalizada() {
      let total = 0;
      const anioSeleccionado = Number(this.select_anio_calendario);

      this.todosRegistrosProyectosAnual.forEach((r) => {
        const proyectoId = String(r.proyectoID);

        if (
          this.proyectosSeleccionados.map(String).includes(proyectoId) &&
          Number(r.anio) === anioSeleccionado
        ) {
          total += this.parseMoney(r.ahorro_duro);
        }
      });

      this.totalSumaPersonalizada = total;

      /*  return total.toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN",
      }); */
    },
    // Fin de suma personalizada

    ///////////////////////////////////////////////////////////////////////////////////busca el valor para luego mostraarlo, se da formato al num en input se y quita formato al guardar o actualizar
    buscarValor(id, mes) {
      let AhorroFinanzas = this.ahorrosMexMesFinanciero.filter(
        (element) => element.id_proyecto == id && element.mes == mes,
      );

      let valores = AhorroFinanzas.map((element) => element.valor);
      if (valores !== "" || valores !== 0) {
        //document.getElementById(id+'-'+mes).value =  valores;
        return this.formatoValorApesos(valores);
      } else {
        //return ''
      }

      //return AhorroFinanzas ? AhorroFinanzas.valor : '';
      //let valor = valores.length > 0 ? valores[0] : '';
      //return valor !== '' ? this.formatoValorApesos(valor) : '';
    },

    formatoValorApesos(value) {
      const numericValue = parseFloat(value);
      if (isNaN(numericValue)) return ""; // Maneja casos vacíos o inválidos

      const options = {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
      };
      const numberFormat = new Intl.NumberFormat("en-US", options);
      return numberFormat.format(numericValue);
    },

    desformatearValor(valorFormateado) {
      if (!valorFormateado) return 0;
      return parseFloat(valorFormateado.replace(/[$,]/g, "")) || 0;
    },

    editarAhorroF(id, mes) {
      this.editarMesFinanzas = id + "_" + mes;
    },

    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR PROYECTOS*/
    consultarSumaProyectos() {
      axios
        .get("proyectosController.php", {
          params: {
            accion: "suma",
          },
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0][1] == true) {
            this.proyectoSumas = response.data[0][0];
          } else {
            alert("En la consulta sumar total por proyecto, no se logro");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR PROYECTOS POR ID PARA QUE TRAEGA DATOS DE CADA PROYECTO*/
    tomarAnioActual() {
      var fechaActual = new Date();
      var dia = fechaActual.getDate().toString().padStart(2, "0");
      var mes = (fechaActual.getMonth() + 1).toString().padStart(2, "0"); // Se suma 1 porque los meses van de 0 a 11
      var anio = fechaActual.getFullYear();
      this.select_anio_calendario = anio;
      this.anio_select = anio;
      this.select_anio_generando_valor = anio;
      this.select_anios_por_mes = anio;
    },
    consultarProyectoID() {
      axios
        .post("proyectosController.php", {
          id_proyecto: this.id_proyecto, //ID PROYECTO
        })
        .then((response) => {
          console.log("proyectoXID", response.data);
          if (response.data[0][1] == true) {
            if (response.data[0][0].length > 0) {
              this.arregloID = response.data[0][0];
              this.columnaImpactoAmbiental = JSON.parse(
                response.data[0][0][0].impacto_ambiental,
              );
              this.seguimientos = 0;
              this.seguimiento_status = true;
              if (this.columnaImpactoAmbiental[0] == "Sin Impacto") {
                this.inputImpactoAmbientalInicial = Array(1);
                this.inputImpactoAmbientalInicial[0] = "0.00";
                this.sinImpacto = "Sin Impacto";
              } else {
                this.inputImpactoAmbientalInicial = Array(
                  this.columnaImpactoAmbiental.length,
                );
                this.sinImpacto = "";
              }
            }
            this.verProyecto();
          } else {
            alert("La consulta de proyectos no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    consultarImpactoAmbieltalXProyectoID() {
      console.log("ID DEL PROYETO ES:", this.id_proyecto);
      if (this.id_proyecto != "") {
        this.documentos_seguimiento = [];
        this.actualizar = 0;
        axios
          .post("impactoAmbientalProyectoController.php", {
            id_proyecto: this.id_proyecto, //ID PROYECTO
          })
          .then((response) => {
            console.log("Consultado Registro Impactos", response.data);
            if (response.data[0][1] == true) {
              if (response.data[0][5].length > 0) {
                this.arregloID = response.data[0][0];
                var comparandoImpactoInicial = "";
                var comparandoImpactoDos = "";
                this.seguimientos = response.data[0][0].length;
                var impactoAmbiental = [];
                var datos = [];

                impactoAmbiental = JSON.parse(
                  response.data[0][0][0].impacto_ambiental,
                );
                console.log("IMPACTO AMBIENTAL", impactoAmbiental);

                /*for (let j = 0; j < response.data[0][2][0].length; j++) {
                impactoAmbiental.push(response.data[0][2][0][j].impacto_ambiental)
              }*/
                if (response.data[0][0][0].status_seguimiento === "Cerrado") {
                  this.seguimiento_status = false;
                } else {
                  this.seguimiento_status = true;
                }

                //var no_repetidos = new Set(impactoAmbiental);
                //this.columnaImpactoAmbiental = Array.from(no_repetidos);;//tiene los nombres de impacto ambiental
                console.log("COLUMNA DE IMPACTO AMBIENTAL", response.data[0][5]);
                this.columnaImpactoAmbiental =  response.data[0][5];//impacto con UNIDAD DE MEDIDA
                 console.log("COLUMNA DE IMPACTO AMBIENTAL VUE",this.columnaImpactoAmbiental);
                this.inputImpactoAmbientalInicial = impactoAmbiental;

                //this.inputImpactoAmbientalInicial = Array(this.columnaImpactoAmbiental.length);

                if (this.columnaImpactoAmbiental[0] == "Sin Impacto") {
                  this.inputImpactoAmbientalInicial = Array(1);
                  this.inputImpactoAmbientalInicial[0] = "0.00";
                  this.sinImpacto = "Sin Impacto";
                  console.log("NO HAY IMPACTO");
                } else {
                  this.inputImpactoAmbientalInicial = Array(
                    this.columnaImpactoAmbiental.length,
                  );
                  this.sinImpacto = "";
                }

                this.inputImpactoAmbiental = response.data[0][2].map(
                  (subArray) => subArray.map((objeto) => objeto.dato),
                );
                this.idsInputImpactoAmbiental = response.data[0][2].map(
                  (subArray) => subArray.map((objeto) => objeto.id_registro),
                ); //los utilizare para actualizar

                //Sumando Columnas
                var sumaC02 = 0;
                var sumaAhorroDuro = 0;
                var sumaAhorroSuave = 0;
                //suma CO2
                for (let i = 0; i < response.data[0][0].length; i++) {
                  var valorC02 = response.data[0][0][i].tons_co2; //tomando los valores de C02
                  var valorAhorroDuro = response.data[0][0][i].ahorro_duro; //tomando los valores de Ahorro Duro
                  var valorAhorroSuave = response.data[0][0][i].ahorro_suave; //tomando los valores de Ahorro Duro
                  valorAhorroDuro = this.formatoSoloNumeros(valorAhorroDuro); //Eliminando pesos
                  valorAhorroSuave = this.formatoSoloNumeros(valorAhorroSuave); //Eliminando pesos
                  sumaC02 = parseFloat(sumaC02) + parseFloat(valorC02);
                  sumaAhorroDuro =
                    parseFloat(sumaAhorroDuro) + parseFloat(valorAhorroDuro); // sumando Ahorro duro
                  sumaAhorroSuave =
                    parseFloat(sumaAhorroSuave) + parseFloat(valorAhorroSuave); // sumando Ahorro duro
                }
                this.sumaCO2 = sumaC02.toFixed(2);
                this.sumaAhorroDuro = this.formatoNumeroApesos(sumaAhorroDuro); //convietiendo a pesos
                this.sumaAhorroSuave =
                  this.formatoNumeroApesos(sumaAhorroSuave); //convietiendo a pesos

                //Sumando Valores de Columna Impacto Ambiental
                var sumas = [];
                for (let i = 0; i < this.inputImpactoAmbiental.length; i++) {
                  for (
                    let j = 0;
                    j < this.inputImpactoAmbiental[i].length;
                    j++
                  ) {
                    valor = this.inputImpactoAmbiental[i][j];
                    valor = String(valor).replaceAll(",", ""); //elimino la "," par que la suma sea correcta y dejo el "."
                    if (isNaN(valor)) {
                      valor = 0;
                    }
                    if (i === 0) {
                      // Inicializar la suma en la primera iteración
                      sumas["suma" + j] = parseFloat(valor);
                      console.log(parseFloat(valor));
                    } else {
                      // Sumar en las iteraciones siguientes
                      sumas["suma" + j] += parseFloat(valor);
                      console.log(parseFloat(valor));
                    }
                  }
                }

                // Redondear al mostrar o almacenar para que no aparecans numero con msa de dos decimas .00
                for (let i in sumas) {
                  sumas[i] = parseFloat(sumas[i]).toLocaleString("es-MX", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  }); // Convertir a número antes de usar toFixed
                }
                this.sumaColumnasImpacto = sumas;

                /*for (let i = 0; i <this.seguimientos[0][2].length; i++) {
                  for (let j = 0; j < this.seguimientos[0][2][i].length; j++) {
                    var valor = this.seguimientos[0][2][i][j].dato;
                    // Utilizar una clave dinámica (suma1, suma2, etc.)
                    sumas['suma' + j] = (sumas['suma' + j]) + parseFloat(valor);
                    console.log(sumas['suma' + j] )
                      //sumando = parseFloat(sumando) + parseFloat(suma);
                        //this.seguimientos[0][2][i][j].push({['Sumado' + j]: sumando.toFixed(2) });
                  }
              }*/

                this.verProyecto();
                this.buscarDocumentos("Seguimiento");
                this.consultarImpactoAmbientalPorNombre(impactoAmbiental);
              } else {
                this.consultarProyectoID(); // si no existe seguimientos consultara proyectos para insetarlos primeros registros
              }
            } else {
              console.log(
                "La consulta de proyectos no se realizo correctamente.",
              );
            }
          })
          .catch((error) => {
            console.log("Erro :-(" + error);
          })
          .finally(() => {});
      } else {
        this.arregloID = [];
        this.seguimientos = 0;
        this.columnaImpactoAmbiental = [];
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR PROYECTOS POR NOMBRE*/
    consultarProyectosPorNombre() {
      axios
        .get("proyectosController.php", {})
        .then((response) => {
          console.log(response.data);
          if (response.data[0][1] == true) {
            if (response.data[0][0].length > 0) {
              this.proyectoNombre = response.data[0][0];
            }
          } else {
            alert("La consulta de proyectos no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR FUENTES*/
    consultarFuentes() {
      axios
        .get("fuentesController.php", {})
        .then((response) => {
          if (response.data[0][1] == true) {
            if (response.data[0][0].length > 0) {
              this.fuentes = response.data[0][0];
            } else {
              this.fuentes = [];
            }
          } else {
            console.log("La consulta de fuentes no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR PLANTAS*/
    consultarPlantas() {
      axios
        .get("plantasController.php", {})
        .then((response) => {
          console.log(response.data[0]);
          if (!response.data[0][1] == false) {
            if (response.data[0][0].length > 0) {
              this.plantas = response.data[0][0];
            }
          } else {
            console.log("La consulta  plantas no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR AREAS*/
    consultarAreas() {
      axios
        .get("areasController.php", {})
        .then((response) => {
          console.log(response.data[0]);
          if (!response.data[0][1] == false) {
            if (response.data[0][0].length > 0) {
              this.areas = response.data[0][0];
            }
          } else {
            alert("La consulta  plantas no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR DEPARTAMENTOS*/
    consultarDepartamentos() {
      axios
        .get("departamentosController.php", {})
        .then((response) => {
          console.log(response.data[0]);
          if (!response.data[0][1] == false) {
            if (response.data[0][0].length > 0) {
              this.departamentos = response.data[0][0];
            }
          } else {
            alert("La consulta  departamentos no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR DEPARTAMENTOS*/
    consultarMetodologias() {
      axios
        .get("metodologiasController.php", {})
        .then((response) => {
          console.log(response.data[0]);
          if (!response.data[0][1] == false) {
            if (response.data[0][0].length > 0) {
              this.metodologias = response.data[0][0];
            }
          } else {
            alert("La consulta  metodologias no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR RESPONSABLES ID*/
    consultarResponsableID() {
      if (this.selectResponsable != "") {
        var id_nombre_responsable = this.selectResponsable.split("-");
        this.id = id_nombre_responsable[0];
        axios
          .post("responsablesController.php", {
            id: this.id, //id Responsable
          })
          .then((response) => {
            console.log(response.data[0]);
            if (response.data[0][1] == true) {
              if (response.data[0].length > 0) {
                this.nuevoResponsable = true;
                this.actualizarResponsable = true;
                this.responsableID = response.data[0][0];
                this.nombre = this.responsableID[0].nombre;
                this.numero_nomina = this.responsableID[0].numero_nomina;
                this.correo = this.responsableID[0].correo;
                this.telefono = this.responsableID[0].telefono;
                if (this.responsableID[0].tipo_usuario == "Financiero") {
                  this.financiero = true;
                } else {
                  this.financiero = false;
                }
              }
            } else {
              alert("La consulta responsables no se realizo correctamente.");
            }
          })
          .catch((error) => {
            console.log("Erro :-(" + error);
          })
          .finally(() => {});
      } else {
        alert("Seleccione al responsable para Actualizar");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR RESPONSABLES*/
    consultarResponsables() {
      axios
        .get("responsablesController.php", {
          params: {
            accion: "Consulta", //id Responsable
          },
        })
        .then((response) => {
          console.log(response.data[0]);
          if (!response.data[0][1] == false) {
            if (response.data[0][0].length > 0) {
              this.responsables = response.data[0][0];
            }
          } else {
            alert("La consulta responsables no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR PILARES*/
    consultarPilaresXobjetivoSeleccionado() {
      /* if(this.checkObjetivos.length >0){
           const valoresAntesDelGuion = this.checkObjetivos.map(item => {
             const partes = item.split('<->'); // utilizo para separar por guion
             return partes[2]//todas las partes en posicion 2 contienen el id_pilar, que necesitaremos para la consulta
           });

           const valoresUnicos = [...new Set(valoresAntesDelGuion)];//Obtengo los numero no repetidos del arreglo 
           console.log(valoresUnicos);
           axios.post('pilaresController.php',{
               idsPilares:valoresUnicos
           }).then(response =>{
               console.log(response.data[0])
               if (response.data[0][1]==true){
                   if (response.data[0][0].length>0) {
                     this.pilares = response.data[0][0]
                     this.misiones = response.data[0][2]
                   }
               }else{
                   alert("La consulta Pilares por Objetivos Seleccionado, no se realizo correctamente.")
               }
           }).catch(error =>{
             console.log('Erro :-('+error)
           }).finally(() =>{
     
           })
     }else{
       this.pilares =''
       this.misiones=''
     }*/
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR OBJETIVOS POR PILARES SELECCIONADA*/
    consultarObjetivosXpilaresSeleccionados() {
      if (this.checkPilares.length > 0) {
        let objetivosPrevios = {};
        if (this.checkObjetivos && this.checkObjetivos.length > 0) {
          this.checkObjetivos.forEach((item) => {
            let partes = item.split("<->");
            let idObj = String(partes[0]).trim();
            let idxObj = parseInt(partes[4]) - 1;
            let tipo =
              this.selectObjetivo && this.selectObjetivo[idxObj]
                ? this.selectObjetivo[idxObj]
                : "indirecto";
            objetivosPrevios[idObj] = tipo;
          });
        }

        var ids_pilares = [];
        var indexs_pilar = [];

        for (let i = 0; i < this.checkPilares.length; i++) {
          var id_pilar = this.checkPilares[i].split("<->")[0];
          var index = this.checkPilares[i].split("<->")[3];
          ids_pilares.push(id_pilar);
          indexs_pilar.push(index);
        }

        this.idsPilares = ids_pilares;

        let cantidad_pilares = [];
        for (let index = 0; index < this.pilares.length; index++) {
          cantidad_pilares[index] = index + 1;
        }

        for (let i = 0; i < this.pilares.length; i++) {
          for (let j = 0; j < this.pilares.length; j++) {
            if (indexs_pilar[i] == j + 1) {
              if (this.selectPilar[j] == "") {
                this.selectPilar[j] = "indirecto";
              }
            }
          }
        }

        let faltantes = cantidad_pilares.filter(
          (elemento) => !indexs_pilar.includes(String(elemento)),
        );
        let separando = faltantes.map(Number);

        for (let i = 0; i < this.pilares.length; i++) {
          for (let j = 0; j < this.pilares.length; j++) {
            if (separando[i] == j + 1) {
              this.selectPilar[j] = "";
            }
          }
        }

        axios
          .post("objetivosController.php", {
            idsPilares: ids_pilares,
          })
          .then((response) => {
            if (response.data[0][1] == true) {
              let listaObjetivos = response.data[0][0] || [];
              this.objetivos = listaObjetivos;

              let nuevosCheckObjetivos = [];
              let nuevosIdsObjetivos = [];
              let nuevoSelectObjetivo = new Array(listaObjetivos.length).fill(
                "",
              );

              listaObjetivos.forEach((obj, index) => {
                let idStr = String(obj.id).trim();

                if (
                  objetivosPrevios[idStr] &&
                  ids_pilares.map(String).includes(String(obj.id_pilares))
                ) {
                  let valorCheck =
                    obj.id +
                    "<->" +
                    obj.nombre +
                    "<->" +
                    obj.id_pilares +
                    "<->" +
                    obj.siglas +
                    "<->" +
                    (index + 1);

                  nuevosCheckObjetivos.push(valorCheck);
                  nuevosIdsObjetivos.push(obj.id);
                  nuevosIdsObjetivos.push(String(obj.id));
                  nuevoSelectObjetivo[index] = objetivosPrevios[idStr];
                }
              });

              this.checkObjetivos = nuevosCheckObjetivos;
              this.idsObjetivos = nuevosIdsObjetivos;
              this.selectObjetivo = nuevoSelectObjetivo;
            } else {
              alert(
                "La consulta Objetivos por Pilares Seleccionados, no se realizo correctamente.",
              );
            }
          })
          .catch((error) => {
            console.log("Error al consultar objetivos: ", error);
          });
      } else {
        this.checkObjetivos = [];
        this.selectObjetivo = [];
        this.objetivos = [];
        this.idsObjetivos = [];
        this.idsPilares = [];
      }
    },
    /*VERIFICANDO OBJETIVOS AL CHECKERA */
    checkeandoObjetivos() {
      var ids_objetivos = [];
      var indexs_objetivos = [];
      for (let i = 0; i < this.checkObjetivos.length; i++) {
        var id_objetivo = this.checkObjetivos[i].split("<->")[0];
        var index_objetivo = this.checkObjetivos[i].split("<->")[4];
        ids_objetivos.push(id_objetivo);
        indexs_objetivos.push(index_objetivo);
      }
      this.idsObjetivos = ids_objetivos;

      posiciones_objetivos = [];
      for (let index = 0; index < this.objetivos.length; index++) {
        //introducciiendo posiciones 0 hasta tamanio
        posiciones_objetivos.push(index + 1);
      }

      //insertando indirecto check seleccionado por primera vez y que sean diferentes a Directo o Indirecto
      for (let i = 0; i < this.objetivos.length; i++) {
        for (let j = 0; j < this.objetivos.length; j++) {
          if (indexs_objetivos[i] == j + 1) {
            if (this.selectObjetivo[j] == "") {
              this.selectObjetivo[j] = "indirecto";
            }
          }
        }
      }

      var no_existen_posiciones = posiciones_objetivos.filter(
        (items) => !indexs_objetivos.includes(String(items)),
      ); //tomo los que no existen en indexs_objetivos.
      var entero_no_existen = no_existen_posiciones.map(Number); //los convierto a valor numerico
      console.log("Los que no existe son:");
      console.log(entero_no_existen);

      entero_no_existen.forEach((posicion) => {
        if (posicion >= 0 && posicion < this.selectObjetivo.length + 1) {
          var num = posicion - 1;
          this.selectObjetivo[num] = "";
          console.log("resetie:" + num);
        }
      });

      //let faltantes = cantidad_pilares.filter(elemento => !indexs_pilar.includes(String(elemento)));

      /*for (let i = 0; i < this.objetivos.length; i++) {// utlizo para que aparazca seleccion en selecObjetivos
       this.selectObjetivo.push("")
     }*/
    },
    checkeandoImpactoAmbiental(id_impacto) {
      console.log(
        (this.idsCheckImpacto = this.checkImpactoAmbiental.map(
          (elementos) => elementos.split("<->")[0],
        )),
      ); //tomando ids

      if (this.idsCheckImpacto.length <= 0) {
        this.selectEmisiones = this.selectEmisiones.map(() => ""); // emiciones a vacio si no existe ningun impacto seleccionado
      }

      //Lo utilizo para limpiar
      const existe = this.idsCheckImpacto.includes(id_impacto);
      if (existe == true) {
        console.log("Existe el impacto " + existe);
      } else {
        //Si no existe en idsCheckImpacto pero si el selectEmision limpiala
        const index = this.selectEmisiones.findIndex((elemento) =>
          elemento.startsWith(`${id_impacto}<->`),
        );

        if (index !== -1) {
          console.log("Se vacio la poscion " + index);
          this.selectEmisiones[index] = "";
        }
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR OBJETIVOS*/
    consultarObjetivos() {
      axios
        .get("objetivosController.php", {
          params: {
            relacional: "objetivoNorelacionada",
          },
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0][1] == true) {
            if (response.data[0][0].length > 0) {
              this.consultarObjetivosRelacional();
              // this.objetivos = response.data[0][0]
            }
          } else {
            alert("La consulta Objetivos, no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR PILARES*/
    consultarPilares() {
      axios
        .get("pilaresController.php", {})
        .then((response) => {
          console.log(response.data[0]);
          if (!response.data[0][1] == false) {
            if (response.data[0][0].length > 0) {
              this.pilares = response.data[0][0];
              this.allPilares = response.data[0][0];
              this.selectPilar = []; //reseteando
              this.idsPilares = []; //reseteando
              this.checkPilares = []; //reseteando
            }
          } else {
            console.log("La consulta Pilares, no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR PILARES POR MISION SELECCIONADA*/
    consultarPilaresXmisionSeleccionada() {
      if (this.checkMisiones.length > 0) {
        console.log(this.checkMisiones);

        var misiones_ids = [];
        var id_mision = "";
        for (var i = 0; i < this.checkMisiones.length; i++) {
          var id_mision = this.checkMisiones[i].split("<->")[0];
          misiones_ids.push(id_mision);
        }
        this.checkPilares = [];
        this.checkObjetivos = [];
        this.selectPilar = [];
        axios
          .post("pilaresController.php", {
            idsMisiones: misiones_ids,
          })
          .then((response) => {
            console.log(response.data[0]);
            if (response.data[0][1] == true) {
              if (response.data[0][0].length > 0) {
                this.pilares = response.data[0][0];
                //this.objetivos = response.data[0][2]
                /*inicializo selectPilar en Seleccione*/
                for (let i = 0; i < this.pilares.length; i++) {
                  this.selectPilar.push("");
                }
              }
            } else {
              alert(
                "La consulta Pilares por Misiones Seleccionadas, no se realizo correctamente.",
              );
            }
          })
          .catch((error) => {
            console.log("Erro :-(" + error);
          })
          .finally(() => {});
      } else {
        this.pilares = "";
        this.objetivos = "";
        this.checkPilares = [];
        this.checkObjetivos = [];
        this.selectPilar = [];
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR PILARES*/
    consultarMisiones() {
      axios
        .get("misionesController.php", {})
        .then((response) => {
          console.log(response.data[0]);
          if (!response.data[0][1] == false) {
            if (response.data[0][0].length > 0) {
              this.misiones = response.data[0][0];
              this.allMisiones = response.data[0][0];
            } else {
              this.allMisiones = [];
              this.misiones = [];
            }
          } else {
            console.log("La consulta Misiones, no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR MISIONES RELACIONADAS A PILARES*/
    consultarMisionesRelacional() {
      axios
        .get("misionesController.php", {
          params: {
            relacional: "relacionada",
          },
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0][1] == true) {
            this.consultarPilares(); //todas las acciones sobre pilar que me consulte nuevamente pilares
            if (response.data[0][0].length > 0) {
              this.pilaresRelacion = response.data[0][0];
            } else {
              this.pilaresRelacion = [];
            }
          } else {
            console.log("La consulta Misiones, no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR OBJETIVOS RELACIONADOS A PILARES*/
    consultarObjetivosRelacional() {
      axios
        .get("objetivosController.php", {
          params: {
            relacional: "relacionada",
          },
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0][1] == true) {
            if (response.data[0][0].length > 0) {
              this.objetivos_ligados = response.data[0][0];
            } else {
              this.objetivos_ligados = [];
            }
          } else {
            console.log(
              "La consulta de Objetivos relacionados, no se realizo correctamente.",
            );
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR IMPACTO AMBIENTAL SSyMA*/
    consultarImpactoAmbientalSSyMA() {
      axios
        .get("impactoAmbientalController.php", {
          params: {
            accion: "consultarImpactoAmbientalSSyMA",
          },
        })
        .then((response) => {
          if (response.data[0][1] == true) {
            if (response.data[0][0].length > 0) {
              const items = response.data[0][0];
              for (let [index, elemento] of items.entries()) {
                this.selectEmisiones[index] = "";
              }
              this.ciclos = [...new Set(items.map((item) => item.ciclo))].sort(
                (a, b) => a.localeCompare(b),
              ); // Ordenar alfabéticamente
              this.es = [...new Set(items.map((item) => item.e_s))];
              this.unidades = [...new Set(items.map((item) => item.unidad))];
              this.clasificaciones = [
                ...new Set(items.map((item) => item.clasificacion)),
              ];
              this.entradas = [
                ...new Set(items.map((item) => item.entradas_salidas)),
              ];
              this.nombres = [...new Set(items.map((item) => item.nombre))];
              this.impactos = [...new Set(items.map((item) => item.impacto))];
              this.requisitos = [
                ...new Set(items.map((item) => item.requisito)),
              ];

              this.impactoAmbientalSSyMA = items;
              console.log(
                "impactosAmbietales SSyMA",
                this.impactoAmbientalSSyMA,
              );
              console.log(
                "inicializando posiciones Emisiones",
                this.selectEmisiones,
              );
            } else {
              this.impactoAmbientalSSyMA = [];
            }
          } else {
            console.log(
              "La consulta impacto ambiental no se realizó correctamente.",
            );
          }
        })
        .catch((error) => {
          console.log("Error:", error);
        });
    },
    //NO APLICA IMPACTO
    validarNA(impacto) {
      console.log("Console: ", impacto.concepto);
      const valor = impacto.concepto?.trim().toUpperCase();
      if (valor === "NA" || valor === "N/A") {
        this.marcarImpactoNoAplica(impacto);
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR IMPACTO AMBIENTAL*/
    consultarImpactoAmbiental() {
      axios
        .get("impactoAmbientalController.php", {
          params: {
            accion: "consultarImpactoAmbiental",
          },
        })
        .then((response) => {
          if (response.data[0][1] == true) {
            if (response.data[0][0].length > 0) {
              const items = response.data[0][0];
              for (let [index, elemento] of items.entries()) {
                this.selectEmisiones[index] = "";
              }
              this.ciclos = [...new Set(items.map((item) => item.ciclo))].sort(
                (a, b) => a.localeCompare(b),
              ); // Ordenar alfabéticamente
              this.es = [...new Set(items.map((item) => item.e_s))];
              this.unidades = [...new Set(items.map((item) => item.unidad))];
              this.clasificaciones = [
                ...new Set(items.map((item) => item.clasificacion)),
              ];
              this.entradas = [
                ...new Set(items.map((item) => item.entradas_salidas)),
              ];
              this.nombres = [...new Set(items.map((item) => item.nombre))];
              this.impactos = [...new Set(items.map((item) => item.impacto))];
              this.requisitos = [
                ...new Set(items.map((item) => item.requisito)),
              ];

              this.impactoAmbiental = items;
              console.log("impactosAmbietales", this.impactoAmbiental);
              console.log(
                "inicializando posiciones Emisiones",
                this.selectEmisiones,
              );
            } else {
              this.impactoAmbiental = [];
            }
          } else {
            console.log(
              "La consulta impacto ambiental no se realizó correctamente.",
            );
          }
        })
        .catch((error) => {
          console.log("Error:", error);
        });
    },

    consultarFactoresCombustibles() {
      axios
        .get("combustiblesController.php")
        .then((response) => {
          console.log("Respuesta combustibles:", response.data);
          if (response.data.status) {
            this.factoresCombustibles = response.data.resultado;
            this.prepararCombustibles();
          }
        })
        .catch((error) => {
          console.log("Error al consultar combustibles:", error);
        });
    },

    prepararCombustibles() {
      this.combustibles = this.factoresCombustibles.map((factor) => ({
        id: factor.id,
        nombre: factor.combustible_energetico,

        cantidad: 0,
        unidad_nombre: factor.unidad_nombre,

        convertirDAa: 0,
        um: factor.da_um,
        unidadConvertida: factor.da_um,

        poderCalorifico: factor.poder_calorifico,
        unidadPC_um: factor.poder_calorifico_um,

        convertirPCa: 0,
        unidadPCConvertido: factor.conversion_poder_calorifico_unidad,

        factor_emision: factor.factor_emision,
        factor_emision_um: factor.factor_emision_um,

        co2: factor.factor_emision_co2_t_mj,
        ch4: factor.factor_emision_ch4_kg_mj,
        n2o: factor.factor_emision_n2o_kg_mj,
        otros: 0,

        co2GJ: 0,
        ch4GJ: 0,
        n2oGJ: 0,

        pcgCO2: factor.potencial_calentamiento_c02,
        pcgCH4: factor.potencial_calentamiento_ch4,
        pcgN2O: factor.potencial_calentamiento_n2o,

        emisionesCO2: 0,
        emisionesCH4: 0,
        emisionesN2O: 0,

        fuente: factor.fuente_oficial,
      }));
      this.ejecutarOperaciones();
    },

    // Calcular valores iniciales
    ejecutarOperaciones() {
      this.combustibles.forEach((item) => {
        this.actualizarCo2(item);
        this.actualizarCh4(item);
        this.actualizarN2o(item);

        this.convertirPCa(item);
        this.operacionEmisionesPorGases(item);
      });
    },

    ejecutarOperaciones() {
      this.combustibles.forEach((item) => {
        this.actualizarCo2(item);
        this.actualizarCh4(item);
        this.actualizarN2o(item);
        this.convertirPCa(item);
        this.operacionEmisionesPorGases(item);
      });
    },

    actualizarCo2(item) {
      item.co2 = Number(item.co2) || 0;
      item.co2GJ = this.formatearNumero(
        item.co2 * this.factoresConversion[0].valor,
      );
    },

    actualizarCh4(item) {
      item.ch4 = Number(item.ch4) || 0;
      item.ch4GJ = item.ch4;
    },

    actualizarN2o(item) {
      item.n2o = Number(item.n2o) || 0;
      item.n2oGJ = item.n2o;
    },

    convertirPCa(item) {
      if (!item.nombre) {
        item.convertirPCa = 0;
        return;
      }

      if (item.nombre === "Gasolina" || item.nombre === "Diésel") {
        item.convertirPCa = this.formatearNumero(
          item.poderCalorifico / 1000 / 158.9873,
        );
        return;
      }

      if (item.nombre === "Gas Natural") {
        item.convertirPCa = this.formatearNumero(
          item.poderCalorifico / this.factoresConversion[1].valor,
        );

        return;
      }

      item.convertirPCa = 0;
    },

    operacionEmisionesPorGases(item) {
      if (item.nombre === "Gasolina" || item.nombre === "Diésel") {
        console.log(
          "Sumando Gasolina y Diesel CO2:",
          Number(item.cantidad) +
            "*" +
            Number(item.convertirPCa) +
            "*" +
            Number(item.co2GJ) +
            "*" +
            Number(item.pcgCO2),
        );
        console.log(
          "Sumando Gasolina y Diesel CH4:",
          Number(item.cantidad) +
            "*" +
            Number(item.convertirPCa) +
            "*" +
            Number(item.ch4GJ) +
            "*" +
            Number(item.pcgCH4),
        );
        console.log(
          "Sumando Gasolina y Diesel N2O:",
          Number(item.cantidad) +
            "*" +
            Number(item.convertirPCa) +
            "*" +
            Number(item.n2oGJ) +
            "*" +
            Number(item.pcgN2O),
        );
        item.emisionesCO2 =
          Number(item.cantidad) *
          Number(item.convertirPCa) *
          Number(item.co2GJ) *
          Number(item.pcgCO2);
        item.emisionesCH4 =
          Number(item.cantidad) *
          Number(item.convertirPCa) *
          Number(item.ch4GJ) *
          Number(item.pcgCH4);
        item.emisionesN2O =
          Number(item.cantidad) *
          Number(item.convertirPCa) *
          Number(item.n2oGJ) *
          Number(item.pcgN2O);
        return;
      }
      if (item.nombre === "Diésel") {
        console.log(
          "Sumando Gasolina y Diesel CO2:",
          Number(item.cantidad) +
            "*" +
            Number(item.convertirPCa) +
            "*" +
            Number(item.co2GJ) +
            "*" +
            Number(item.pcgCO2),
        );
        console.log(
          "Sumando Gasolina y Diesel CH4:",
          Number(item.cantidad) +
            "*" +
            Number(item.convertirPCa) +
            "*" +
            Number(item.ch4GJ) +
            "*" +
            Number(item.pcgCH4),
        );
        console.log(
          "Sumando Gasolina y Diesel N2O:",
          Number(item.cantidad) +
            "*" +
            Number(item.convertirPCa) +
            "*" +
            Number(item.n2oGJ) +
            "*" +
            Number(item.pcgN2O),
        );
        item.emisionesCO2 =
          Number(item.cantidad) *
          Number(item.convertirPCa) *
          Number(item.co2GJ) *
          Number(item.pcgCO2);
        item.emisionesCH4 =
          Number(item.cantidad) *
          Number(item.convertirPCa) *
          Number(item.ch4GJ) *
          Number(item.pcgCH4);
        item.emisionesN2O =
          Number(item.cantidad) *
          Number(item.convertirPCa) *
          Number(item.n2oGJ) *
          Number(item.pcgN2O);
        return;
      }
      if (item.nombre === "Gas Natural") {
        console.log(
          "Gas Natural:",
          Number(item.cantidad) +
            "*" +
            Number(item.convertirPCa) +
            "*" +
            Number(item.co2GJ) +
            "*" +
            Number(item.pcgCO2),
        );
        console.log(
          "Gas Natural:",
          Number(item.cantidad) +
            "*" +
            Number(item.convertirPCa) +
            "*" +
            Number(item.ch4GJ) +
            "*" +
            Number(item.pcgCH4),
        );
        console.log(
          "Gas Natural:",
          Number(item.cantidad) +
            "*" +
            Number(item.convertirPCa) +
            "*" +
            Number(item.n2oGJ) +
            "*" +
            Number(item.pcgN2O),
        );
        item.emisionesCO2 =
          Number(item.cantidad) *
          Number(item.convertirPCa) *
          Number(item.co2GJ) *
          Number(item.pcgCO2);
        item.emisionesCH4 =
          Number(item.cantidad) *
          Number(item.convertirPCa) *
          Number(item.ch4GJ) *
          Number(item.pcgCH4);
        item.emisionesN2O =
          Number(item.cantidad) *
          Number(item.convertirPCa) *
          Number(item.n2oGJ) *
          Number(item.pcgN2O);
        return;
      }
    },

    actualizarDatosCombustible(combustible) {
      console.log("Combustible a actualizar:", combustible);

      axios
        .post("combustiblesController.php", {
          combustible: combustible,
        })
        .then((response) => {
          console.log("Respuesta actualizar:", response.data);

          if (response.data.status) {
            alert("Combustible actualizado correctamente.");
          } else {
            alert(
              response.data.mensaje || "No se pudo actualizar el combustible.",
            );
          }
        })
        .catch((error) => {
          console.log("Error al actualizar combustible:", error);

          alert("Ocurrió un error al actualizar el combustible.");
        });
    },

    actualizarCantidad(item, event) {
      const valor = event.target.value.replace(/,/g, "");

      item.cantidad = valor === "" ? 0 : Number(valor);
      this.ejecutarOperaciones();
    },

    formatearNumero(valor) {
      if (valor === null || valor === undefined || valor === "") {
        return "";
      }
      return Number(valor).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 9,
      });
    },

    formatearNumeroMenosDigitos(valor) {
      if (valor === null || valor === undefined || valor === "") {
        return "";
      }

      return Number(valor).toLocaleString("en-US", {
        minimumFractionDigits: 6,
        maximumFractionDigits: 6,
      });
    },

    consultarFactoresConversion() {
      axios
        .get("factoresConversionController.php", {
          params: {
            accion: "Consulta",
          },
        })
        .then((response) => {
          console.log("factores de conversion", response.data);
          if (response.data.status) {
            this.factoresConversion = response.data.resultado;
          } else {
            Swal.fire({
              icon: "error",
              title: "Error",
              text: "La consulta de factores de conversión no se realizó correctamente.",
            });
          }
        })
        .catch((error) => {
          console.log("Error :-( " + error);
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Ocurrió un error al consultar los factores de conversión.",
          });
        })
        .finally(() => {});
    },
    editarFactorConversion(id) {
      if (this.factorEditando !== null && this.factorEditando !== id) {
        Swal.fire({
          icon: "warning",
          title: "Edición en curso",
          text: "Primero guarda o cancela el factor que estás editando.",
          showConfirmButton: false,
          timer: 2000,
        });
        return;
      }
      const factor = this.factoresConversion.find((factor) => factor.id === id);
      if (factor) {
        this.factorOriginal = { ...factor };
        this.factorEditando = id;
      }
    },

    cancelarEdicionFactor(factor) {
      // Si es un factor nuevo, eliminarlo de la tabla
      if (factor.nuevo) {
        const indice = this.factoresConversion.findIndex(
          (item) => item.id === factor.id,
        );
        if (indice !== -1) {
          this.factoresConversion.splice(indice, 1);
        }
        this.factorOriginal = null;
        this.factorEditando = null;
        return;
      }

      // Si es un factor existente, restaurar sus valores originales
      const indice = this.factoresConversion.findIndex(
        (item) => item.id === factor.id,
      );
      if (indice !== -1 && this.factorOriginal) {
        this.factoresConversion[indice] = {
          ...this.factorOriginal,
        };
      }
      this.factorOriginal = null;
      this.factorEditando = null;
    },

    actualizarFactorConversion(factor) {
      axios
        .put("factoresConversionController.php", factor)
        .then((response) => {
          console.log("Respuesta actualizar:", response.data);
          if (response.data.status) {
            this.factorEditando = null;

            Swal.fire({
              icon: "success",
              title: "Actualizado",
              text: "Factor de conversión actualizado correctamente.",
              showConfirmButton: false,
              timer: 1500,
            });
          } else {
            Swal.fire({
              icon: "error",
              title: "Error",
              text:
                response.data.mensaje ||
                "No se pudo actualizar el factor de conversión.",
              showConfirmButton: false,
              timer: 2000,
            });
          }
        })
        .catch((error) => {
          console.log("Error al actualizar:", error);

          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Ocurrió un error al actualizar el factor de conversión.",
            showConfirmButton: false,
            timer: 2000,
          });
        });
    },

    agregarFactorConversion() {
      const nuevoFactor = {
        id: "nuevo_" + Date.now(),
        unidad: "",
        unidad_medida: "",
        valor: "",
        um_poder_calorifico: "",
        nuevo: true,
      };

      // Agregar el nuevo registro AL INICIO
      this.factoresConversion.unshift(nuevoFactor);

      // Ponerlo inmediatamente en modo edición
      this.factorEditando = nuevoFactor.id;
    },

    validarFactorConversion(factor) {
      if (
        factor.unidad === "" ||
        factor.unidad_medida === "" ||
        factor.valor === "" ||
        factor.um_poder_calorifico === ""
      ) {
        return false;
      }

      return true;
    },
    crearFactorConversion(factor) {
      if (!this.validarFactorConversion(factor)) {
        Swal.fire({
          icon: "warning",
          title: "Campos incompletos",
          text: "Debes llenar todos los campos del factor de conversión.",
        });

        return;
      }

      axios
        .post("factoresConversionController.php", factor)
        .then((response) => {
          console.log("Respuesta crear:", response.data);
          if (response.data.status) {
            // El backend debe devolver el ID generado
            const indice = this.factoresConversion.findIndex(
              (item) => item.id === factor.id,
            );
            if (indice !== -1) {
              this.factoresConversion[indice] = {
                ...this.factoresConversion[indice],
                id: response.data.id,
                nuevo: false,
              };
            }
            this.factorEditando = null;
            Swal.fire({
              icon: "success",
              title: "Agregado",
              text: "Factor de conversión agregado correctamente.",
              showConfirmButton: false,
              timer: 1500,
            });
          } else {
            Swal.fire({
              icon: "error",
              title: "Error",
              text:
                response.data.mensaje ||
                "No se pudo agregar el factor de conversión.",
              showConfirmButton: false,
              timer: 2000,
            });
          }
        })
        .catch((error) => {
          console.log("Error al crear:", error);
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Ocurrió un error al agregar el factor de conversión.",
            showConfirmButton: false,
            timer: 2000,
          });
        });
    },

    //*TEXT AREA REQUISITOS LEGALES ASOCIADOS* */
    buscarRequisitos() {
      if (!this.requisito.trim()) {
        this.requisitosFiltrados = [];
        return;
      }

      const texto = this.requisito.toLowerCase();
      this.requisitosFiltrados = this.requisitos.filter((item) =>
        item.toLowerCase().includes(texto),
      );
    },

    seleccionarRequisito(item) {
      this.requisito = item;
      this.mostrarListaRequisitos = false;
    },

    ocultarLista() {
      setTimeout(() => {
        this.mostrarListaRequisitos = false;
      }, 700); // Ajusta el tiempo según tus necesidades
    },

    /* TABLA DE IMPACTOS AMBIENTALES */
    consultarTodosImpactosProyectosEAD() {
      axios
        .get("impactosAmbientalesController.php", {
          params: { accion: "consultarTodos" },
        })
        .then((response) => {
          if (response.data.status === "success") {
            this.catalogoImpactosAmbientalesEAD = response.data.impactos;
          } else {
            console.warn(
              "No se pudieron consultar los impactos ambientales EAD",
            );
          }
        })
        .catch((error) => {
          console.error("Error al consultar todos los impactos: ", error);
        });
    },
    consultarImpactosAmbientalesOTS() {
      axios
        .get("impactosAmbientalesControllerOTS.php", {
          params: { accion: "impactosAmbientalesOTS" },
        })
        .then((response) => {
          if (response.data.status === "success") {
            this.catalogoImpactosAmbientalesOTSCompleto =
              response.data.impactos;
            this.catalogoImpactosAmbientalesOTS = response.data.impactos
              .map((item) => {
                const nombre = item.nombre;
                const posicion = nombre.lastIndexOf("(");

                if (posicion !== -1) {
                  return nombre.substring(0, posicion).trim();
                }

                return nombre.trim();
              })
              .filter((nombre) => nombre);

            this.catalogoUnidadesOTS = response.data.impactos
              .map((item) => item.unidad)
              .filter(
                (unidad) =>
                  unidad !== null && unidad !== undefined && unidad !== "",
              )
              .map((unidad) => String(unidad).trim());
          }
        })
        .catch((error) => {
          console.error("Error al consultar impactos ambientales OTS: ", error);
        });
    },
    consultarCalculadorafeOTS() {
      axios
        .get("impactosAmbientalesControllerOTS.php", {
          params: { accion: "calculadorafe" },
        })
        .then((response) => {
          if (response.data.status === "success") {
            this.calculadoraFeCombustibles = response.data.calcFe;
          }
        })
        .catch((error) => {
          console.log(
            "Error al consultar calculadora fe combustibles energéticos: ",
            error,
          );
        });
    },
    guardarImpactoDeProyecto() {
      if (this.nombre_proyecto?.trim() == "") {
        Swal.fire({
          icon: "warning",
          title: "Sin nombre de proyecto",
          text: "Agregue el Nombre del Proyecto en la parte superior antes de registrar los impactos.",
          confirmButtonText: "Aceptar",
        });
        return;
      }

      if (
        !Array.isArray(this.emisiones_aspectos_ambientales_proyecto_ead) ||
        this.emisiones_aspectos_ambientales_proyecto_ead.length === 0
      ) {
        Swal.fire({
          icon: "warning",
          title: "Sin impactos",
          text: "Debes agregar al menos un impacto ambiental.",
          confirmButtonText: "Aceptar",
        });
        return;
      }

      const camposRequeridos = {
        diagrama: "Diagrama",
        tipo: "Tipo",
        concepto: "Concepto",
        alcance: "Alcance",
        cantidad: "Cantidad",
        um: "Unidad de medida",
        co2: "CO2",
        referencia: "Referencia",
      };

      for (
        let index = 0;
        index < this.emisiones_aspectos_ambientales_proyecto_ead.length;
        index++
      ) {
        const impacto = this.emisiones_aspectos_ambientales_proyecto_ead[index];
        for (const campo in camposRequeridos) {
          const valor = impacto[campo];
          if (
            valor === null ||
            valor === undefined ||
            (typeof valor === "string" && valor.trim() === "")
          ) {
            Swal.fire({
              icon: "warning",
              title: "Campo requerido",
              text: `El campo "${camposRequeridos[campo]}" es requerido en el impacto #${index + 1}.`,
              confirmButtonText: "Aceptar",
            });
            return;
          }
        }
      }

      const datos = {
        nombre_indicador: this.nombre_proyecto,
        id_equipo: this.id_actualizar !== "" ? this.id_actualizar : null,
        impactos: this.emisiones_aspectos_ambientales_proyecto_ead.map(
          (impacto) => ({
            id: impacto.id ?? null,
            diagrama: impacto.diagrama,
            tipo: impacto.tipo,
            concepto: impacto.concepto,
            alcance: impacto.alcance,
            cantidad: impacto.cantidad,
            um: impacto.um,
            co2: impacto.co2,
            referencia: impacto.referencia,
          }),
        ),
      };

      console.log("Impactos a guardar/actualizar:", datos);

      axios
        .post("impactosAmbientalesController.php", datos)
        .then((response) => {
          console.log("Respuesta del servidor:", response.data);
          if (response.data.status === "success") {
            Swal.fire({
              icon: "success",
              title: "¡Guardado correctamente!",
              text: `${response.data.cantidad} impacto(s) ambiental(es) procesado(s) correctamente.`,
              showConfirmButton: false,
              timer: 3000,
              timerProgressBar: true,
            });
            this.banderaImpactoGuardado = true;
            setTimeout(() => {
              this.banderaImpactoGuardado = false;
            }, 3000);
            this.consultarTodosImpactosProyectosEAD();
          } else {
            Swal.fire({
              icon: "error",
              title: "Error",
              text:
                response.data.message ||
                "No se pudieron guardar los impactos ambientales.",
              confirmButtonText: "Aceptar",
            });
          }
        })
        .catch((error) => {
          console.error("Error al guardar los impactos:", error);
          Swal.fire({
            icon: "error",
            title: "Error de conexión",
            text: "Ocurrió un error al intentar guardar los impactos ambientales.",
            confirmButtonText: "Aceptar",
          });
        });
    },

    marcarImpactoNoAplica(impacto) {
          Swal.fire({
              title: '¿Estás seguro?',
              text: 'Los campos se marcaran con: (N/A). ¿Deseas continuar?',
              icon: 'warning',
              showCancelButton: true,
              confirmButtonColor: '#1c7836',
              cancelButtonColor: '#6c757d',
              confirmButtonText: 'Sí, marcar como N/A',
              cancelButtonText: 'Cancelar'
          }).then((result) => {
              if (result.isConfirmed) {

                  impacto.diagrama = 'N/A';
                  impacto.tipo = 'N/A';
                  impacto.concepto = 'N/A';
                  impacto.alcance = 0;
                  impacto.um = 'N/A';
                  impacto.referencia = 'N/A';

                  this.aplicarNA = true;
              }
          });
      },
    reviertirNoAplica(impacto) {
        impacto.diagrama = '';
        impacto.tipo = '';
        impacto.concepto = '';
        impacto.alcance = '';
        impacto.um = '';
        impacto.referencia = '';
        this.aplicarNA = false;
    },
    nuevaFilaEmision() {
      this.emisiones_aspectos_ambientales_proyecto_ead.push({
        id: null,
        diagrama: "",
        tipo: "",
        concepto: "",
        alcance: "",
        cantidad: 0,
        um: "",
        co2: 0,
        referencia: "",
      });
    },
    eliminarImpacto(index) {
      if (this.emisiones_aspectos_ambientales_proyecto_ead.length === 1) {
        Swal.fire({
          icon: "warning",
          title: "No se puede eliminar",
          text: "Debe existir al menos un impacto ambiental",
        });

        return;
      }

      const impacto = this.emisiones_aspectos_ambientales_proyecto_ead[index];

      if (!impacto.id) {
        this.emisiones_aspectos_ambientales_proyecto_ead.splice(index, 1);

        return;
      }

      this.emisiones_aspectos_ambientales_proyecto_ead.splice(index, 1);
    },
    ocultarAyuda() {
      this.filaAyudaActiva = null;
    },
    mostrarAyuda(alcance, index) {
      this.filaAyudaActiva = index;
      const descripciones = {
        1: "Alcance 1: Emisiones directas de GEI provenientes de fuentes que son propiedad o están bajo control de la organización.",
        2: "Alcance 2: Emisiones indirectas asociadas a la generación de electricidad, vapor, calefacción o enfriamiento adquiridos y consumidos por la organización.",
        3: "Alcance 3: Otras emisiones indirectas generadas a lo largo de la cadena de valor de la organización que ocurren fuera de sus límites operacionales.",
      };

      this.textoAyudaAlcance = descripciones[alcance];
    },
    obtenerOpcionesConceptos() {
      const valores = [];

      this.catalogoImpactosAmbientalesEAD.forEach((item) => {
        const valor = item.concepto;
        if (valor) {
          const conceptos = String(valor)
            .split(",")
            .map((c) => c.trim())
            .filter((c) => c !== "");

          valores.push(...conceptos);
        }
      });

      if (Array.isArray(this.catalogoImpactosAmbientalesOTS)) {
        this.catalogoImpactosAmbientalesOTS.forEach((valor) => {
          if (valor) valores.push(String(valor).trim());
        });
      }

      this.calculadoraFeCombustibles.forEach((valor) => {
        if (valor) {
          const titulo = String(valor.combustible_energetico ?? "").trim();
          if (titulo) valores.push(titulo);
        }
      });

      const unicos = new Map();
      valores.forEach((valor) => {
        const texto = String(valor).trim();
        if (!unicos.has(texto.toLowerCase()))
          unicos.set(texto.toLowerCase(), texto);
      });

      return Array.from(unicos.values());
    },
    obtenerOpcionesUM() {
      const valores = [];
      this.catalogoImpactosAmbientalesEAD.forEach((item) => {
        if (item.um) valores.push(String(item.um).trim());
      });
      if (Array.isArray(this.catalogoUnidadesOTS)) {
        this.catalogoUnidadesOTS.forEach((unidad) => {
          if (unidad) valores.push(String(unidad).trim());
        });
      }
      const unicos = new Map();
      valores.forEach((valor) => {
        const texto = String(valor).trim();
        if (!unicos.has(texto.toLowerCase()))
          unicos.set(texto.toLowerCase(), texto);
      });
      return Array.from(unicos.values());
    },
    obtenerOpcionesCatalogo(campo) {
      const valores = this.catalogoImpactosAmbientalesEAD
        .map((item) => item[campo])
        .filter((valor) => valor);
      const unicos = new Map();
      valores.forEach((valor) => {
        const texto = String(valor).trim();
        if (!unicos.has(texto.toLowerCase()))
          unicos.set(texto.toLowerCase(), texto);
      });

      return Array.from(unicos.values());
    },
    calculartco2(impacto) {
      const conceptoImpacto = impacto.concepto;
      const datos = this.calculadoraFeCombustibles.find(
        (item) => item.combustible_energetico === conceptoImpacto,
      );
      if (!datos) return 0;

      if (impacto.concepto === "Electricidad") {
        const tco2e =
          ((Number(impacto.cantidad) || 0) *
            (Number(datos.factor_emision) || 0)) /
          1000;
        return Number(tco2e.toFixed(6));
      } else {
        let datoConversion;
        if (impacto.concepto === "Gasolina" || impacto.concepto === "Diésel") {
          const buscarValor = this.factoresConversion.find(
            (item) =>
              item.unidad_medida === "GJ" && item.um_poder_calorifico === "MG",
          );
          datoConversion = buscarValor ? buscarValor.valor : 0;
        } else {
          datoConversion = 1000;
        }
        let poderCalorificoConver;
        if (impacto.concepto === "Gas Natural") {
          poderCalorificoConver = (datos.poder_calorifico / 1000000).toFixed(5);
        } else {
          poderCalorificoConver = (
            datos.poder_calorifico /
            1000 /
            158.9873
          ).toFixed(9);
        }
        const co2t_gj = (
          datos.factor_emision_co2_t_mj * datoConversion
        ).toFixed(4);
        const co2_tco2e =
          impacto.cantidad *
          poderCalorificoConver *
          co2t_gj *
          datos.potencial_calentamiento_c02;
        const ch4_tco2eq =
          impacto.cantidad *
          poderCalorificoConver *
          datos.factor_emision_ch4_kg_mj *
          datos.potencial_calentamiento_ch4;
        const n20_tco2eq =
          impacto.cantidad *
          poderCalorificoConver *
          datos.factor_emision_n2o_kg_mj *
          datos.potencial_calentamiento_n2o;
        const tco2e = co2_tco2e + ch4_tco2eq + n20_tco2eq;

        return Number(tco2e.toFixed(6));
      }
    },
    descargarImagenTabla() {
      const elementoTabla = document.getElementById("tablaImpactosAmbientales");

      if (!elementoTabla)
        return Swal.fire("Error", "No se encontró la tabla", "error");

      const inputsOriginales = elementoTabla.querySelectorAll("input, select");
      const valoresOriginales = Array.from(inputsOriginales).map((el) => {
        if (el.tagName === "SELECT")
          return el.options[el.selectedIndex]
            ? el.options[el.selectedIndex].text
            : "";
        return el.value || "";
      });

      Swal.fire({
        title: "Generando imagen...",
        didOpen: () => {
          Swal.showLoading();
        },
      });

      html2canvas(elementoTabla, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        onclone: (documentoClonado) => {
          const tablaClonada = documentoClonado.getElementById(
            "tablaImpactosAmbientales",
          );
          const inputsClonados = tablaClonada.querySelectorAll("input, select");
          inputsClonados.forEach((input, index) => {
            const divTexto = documentoClonado.createElement("div");
            divTexto.innerText = valoresOriginales[index];
            divTexto.className = input.className;
            divTexto.style.cssText =
              "border: 1px solid #dee2e6; border-radius: 0.375rem; padding: 0.25rem 0.5rem; display: flex; align-items: center; justify-content: center; min-height: 31px; width: 100%; word-break: break-word;";
            divTexto.style.backgroundColor =
              input.style.backgroundColor ||
              (input.disabled ? "#e9ecef" : "#ffffff");
            input.parentNode.replaceChild(divTexto, input);
          });
        },
      }).then((canvas) => {
        let enlaceTemporal = document.createElement("a");
        let nombreArchivo = this.nombre_indicador
          ? this.nombre_indicador.replace(/\s+/g, "_")
          : "EAD";
        enlaceTemporal.download = `Impactos_Ambientales_${nombreArchivo}.png`;
        enlaceTemporal.href = canvas.toDataURL("image/png");
        enlaceTemporal.click();
        Swal.close();
      });
    },
    limpiarProyectoEAD() {
      this.emisiones_aspectos_ambientales_proyecto_ead = [
        {
          id: null,
          id_eads: null,
          diagrama: "",
          tipo: "",
          concept: "",
          alcane: "",
          cantidad: 0,
          um: "",
          co2: 0,
          referencia: "",
        },
      ];
      this.nombre_proyecto = "";
      this.filtroEAD = "";
      this.mostrarListaEAD = false;
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR IMPACTO AMBIENTAL X NOMBRE PARA OBTENER ID's*/
    consultarImpactoAmbientalPorNombre(nombresImpactos) {
      console.log("nombre????????", nombresImpactos);

      let arregloNombresImpactos = [];
      arregloNombresImpactos = nombresImpactos.map((nombre) => {
        return nombre.split("->")[0].trim();
      });

      console.log("ARREGLOOO", arregloNombresImpactos);

      axios
        .get("impactoAmbientalController.php", {
          params: {
            accion: "buscar por nombre",
            impactos: arregloNombresImpactos, //envio el arreglo de nombres para obtener los ids
          },
        })
        .then(async (response) => {
          console.log(
            "Consulta Impactos Ambientales x proyecto con ID",
            response.data,
          );
          if (response.data[1] == true) {
            if (response.data[0].length > 0) {
              let items = response.data[0];
              for (let index = 0; index < items.length; index++) {
                let id_impacto = items[index].id;
                items[index].documentos =
                  await this.buscarDocumentosXImpactoAmbiental(
                    "Impacto Ambiental",
                    id_impacto,
                  );
              }
              this.impactoAmbientalConID = items;
            } else {
              this.impactoAmbientalConID = [
                { id: 0, nombre: "Sin Impacto", documentos: 0 },
              ]; //Si no hay impacto ambiental
            }
          } else {
            alert("La consulta impacto ambiental con nombres no se realizó.");
          }
        })
        .catch((error) => {
          console.log("Error:", error);
        });
    },
    proyectosEADFiltrados() {
      if (!this.filtroBuscarEAD) {
        return this.catalogoProyectosEAD;
      }

      const busqueda = this.filtroBuscarEAD.toLowerCase();

      return this.catalogoProyectosEAD.filter(
        (p) =>
          p.nombre_indicador &&
          p.nombre_indicador.toLowerCase().includes(busqueda),
      );
    },
    consultarListaProyectosEAD() {
      axios
        .get("integracionEADController.php", {
          params: {
            accion: "listarProyectos",
          },
        })
        .then((response) => {
          if (response.data.status === "success") {
            this.catalogoProyectosEAD = response.data.proyectos;
          }
        });
    },
    seleccionarProyectoEAD(proyecto) {
      axios
        .get("integracionEADController.php", {
          params: {
            accion: "obtenerImpactosProyecto",
            id_equipo: proyecto.id_equipo,
          },
        })
        .then((response) => {
          if (
            response.data.status === "success" &&
            response.data.impactos.length > 0
          ) {
            this.emisiones_aspectos_ambientales_proyecto_ead =
              response.data.impactos.map((imp) => ({
                id: null,
                id_eads: imp.id,
                diagrama: imp.diagrama || "",
                tipo: imp.tipo || "",
                concepto: imp.concepto || "",
                alcance: imp.alcance || "",
                cantidad: parseFloat(imp.cantidad) || 0,
                um: imp.um || "",
                co2: parseFloat(imp.co2) || 0,
                referencia: imp.referencia || "",
              }));

            if (!this.nombre_proyecto) {
              this.nombre_proyecto = proyecto.nombre_indicador;
            }

            this.mostrarMenuEAD = false;
            this.filtroBuscarEAD = "";
          }
        })
        .catch((error) =>
          console.error("Error al cargar impactos del sistema EAD: ", error),
        );
    },
    formatearImpactoVisual(conceptoBruto, alcancesJSON, index) {
      if (!conceptoBruto) return "";

      if (conceptoBruto.includes("->")) {
        return conceptoBruto;
      }

      let um = "";
      if (this.umConceptoFe && this.umConceptoFe[conceptoBruto]) {
        um = this.umConceptoFe[conceptoBruto].da_um || "";
      } else if (
        this.umConceptoImpactoAmbiental &&
        this.umConceptoImpactoAmbiental[conceptoBruto]
      ) {
        um = this.umConceptoImpactoAmbiental[conceptoBruto] || "";
      }

      let textoFinal = um ? `${conceptoBruto} (${um})` : conceptoBruto;

      if (alcancesJSON) {
        let alcances = this.parseJSONSeguro(alcancesJSON);
        if (alcances && alcances[index]) {
          let textoAlcance = String(alcances[index])
            .replace("Alcance", "")
            .trim();
          textoFinal += ` -> Alcance ${textoAlcance}`;
        }
      }

      return textoFinal;
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR IMPACTO AMBIENTAL CON DOCUMENTOS*/
    consultarImpactoAmbientalConDocumentos() {
      axios
        .get("impactoAmbientalController.php")
        .then(async (response) => {
          console.log(response.data[0]);
          if (response.data[0][1] == true) {
            if (response.data[0][0].length > 0) {
              const items = response.data[0][0];
              for (let [index, elemento] of items.entries()) {
                this.selectEmisiones[index] = "";
                elemento.id = Number(elemento.id);

                // Espera correctamente el resultado de `buscarDocumentos`
                // Usamos `await` para esperar a que `buscarDocumentos` termine antes de asignar el valor
                elemento.documentos =
                  await this.buscarDocumentosXImpactoAmbiental(
                    "Impacto Ambiental",
                    elemento.id,
                  );

                // Mostrar el número de documentos encontrados para cada elemento
                console.log(
                  "Documentos por Impacto Ambiental",
                  elemento.documentos,
                  elemento.id,
                );
              }
              this.impactoAmbiental = items;
              console.log("Resultado final:", this.impactoAmbiental);
            } else {
              this.impactoAmbiental = [];
            }
          } else {
            console.log(
              "La consulta impacto ambiental no se realizó correctamente.",
            );
          }
        })
        .catch((error) => {
          console.log("Error:", error);
        });
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR VALORES*/
    consultarValores() {
      axios
        .get("valoresController.php", {})
        .then((response) => {
          console.log(response.data[0]);
          if (response.data[0][1] == true) {
            if (response.data[0][0].length > 0) {
              this.valores = response.data[0][0];
            } else {
              this.valores = [];
            }
          } else {
            alert("La consulta valores, no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR IMPACTO AMBIENTAL*/
    descargarExcel() {
      axios
        .post("descargar_excel.php", {})
        .then((response) => {
          console.log(response.data);
          if (response.data.success) {
            // Crear un enlace temporal para descargar el archivo
            const link = document.createElement("a");
            link.href = "reportes/" + response.data.archivo;
            link.download = response.data.archivo;

            // Agregar el enlace al DOM y hacer clic en él
            document.body.appendChild(link);
            link.click();

            // Eliminar el enlace del DOM después de la descarga
            document.body.removeChild(link);
          } else {
            alert("No se genero el archivo.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////SUMA IMPACTO AMBIENTAL*/
    /* sumaImpactoAmbiental() {
      axios.post('impactoAmbientalController.php', {
        suma: 'suma'
      }).then(response => {
        console.log("SUMAS")
        console.log(response.data)
        if (response.data[0][1] == true) {
          this.sumasImpactoAmbiental = response.data[0][0]
        } else {
          alert("La consulta sumaImpactoAmbiental, no se realizo correctamente.")
        }
      }).catch(error => {
        console.log('Erro :-(' + error)
      }).finally(() => {

      })
    }, */
    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR PLANTA*/
    insertarPlanta() {
      if (this.nueva != "" && this.siglas != "") {
        axios
          .post("plantasController.php", {
            nueva: this.nueva,
            siglas: this.siglas,
          })
          .then((response) => {
            this.nueva = "";
            this.siglas = "";
            console.log(response.data);
            if (!response.data[0] == false) {
              this.myModalCRUD.hide();
              this.consultarPlantas();
            } else {
              alert("La inserción de Planta, no se realizo correctamente.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Nombre y Siglas son requeridos");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR ESTANDARES CO2*/
    insertarEstandaresCO2() {
      if (
        this.nueva !== "" &&
        this.cantidad !== "" &&
        this.unidadMedida !== "" &&
        this.descripcionCa !== ""
      ) {
        //&& this.descripcionUM !== ''
        axios
          .post("estandaresCO2Controller.php", {
            nueva: this.nueva,
            cantidad: this.cantidad + " " + this.descripcionCa,
            //unidadMedida: this.unidadMedida+' '+this.descripcionUM
            unidadMedida: this.unidadMedida,
          })
          .then((response) => {
            this.nueva = "";
            this.cantidad = "";
            this.unidadMedida = "";
            this.descripcionCa = "";
            this.descripcionUM = "";
            console.log(response.data);
            if (!response.data[0] == false) {
              // this.myModalCRUD.hide()
              this.consultarEstandaresCO2();
              alert("Alta exitosa..");
              this.myModal.hide();
            } else {
              alert("La inserción de Planta, no se realizo correctamente.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son obligatorios");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR PLANTAS*/
    consultarEstandaresCO2() {
      axios
        .get("estandaresCO2Controller.php", {})
        .then((response) => {
          console.log(response.data[0]);
          if (response.data[0][1] == true) {
            if (response.data[0][0].length > 0) {
              this.estandares = response.data[0][0];
            } else {
              this.estandares = [];
            }
          } else {
            console.log("La consulta  plantas no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////CONSULTAR AREAS*/
    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR IMPACTO AMBIENTAL SSyMA*/
    insertarImpactoAmbientalCatalogoSSyMA() {
      /* if (this.nueva != '') { */
      axios
        .post("impactoAmbientalControllerSSyMA.php", {
          /* cantidad: this.cantidad,
          unidadMedida: this.unidadMedida */
          aspecto: this.aspecto,
          unidad: this.unidad,
          clasificacion: this.clasificacion,
          ciclo: this.ciclo,
          entradas_salidas: this.entradas_salidas,
          impacto: this.impacto,
          requisito: this.requisito,
          alcance: this.alcance,
          CO2: this.CO2,
          CH4: this.CH4,
          NO2: this.NO2,
          CO2CO2e: this.CO2CO2e,
          CH4CO2e: this.CH4CO2e,
          N2OCO2e: this.N2OCO2e,
          e_s: this.e_s,
        })
        .then((response) => {
          //this.nueva = ''
          console.log(response.data);
          if (!response.data[0] == false) {
            // this.myModalCRUD.hide()
            this.consultarImpactoAmbientalSSyMA();
            this.myModal.hide();
            //alert('Alta exitosa..');
            Swal.fire({
              position: "center",
              icon: "success",
              title: "¡Guardado!",
              text: "El Aspecto Ambiental se guardó correctamente",
              showConfirmButton: false,
              timer: 1500,
            });
            ////Reseteo las variables despues de insertar
            this.aspecto = "";
            this.unidad = "";
            this.clasificacion = "";
            this.ciclo = "";
            this.entradas_salidas = "";
            this.impacto = "";
            this.requisito = "";
            this.alcance = "";
            this.CO2 = "";
            this.CH4 = "";
            this.NO2 = "";
            this.CO2CO2e = "";
            this.CH4CO2e = "";
            this.N2OCO2e = "";
          } else {
            alert("La inserción de Planta, no se realizo correctamente.");
          }
        })
        .catch((error) => {
          //console.log('Erro :-('+error)
        })
        .finally(() => {});
      /* } else {
        alert('Todos los campos son obligatorios')
      } */
    },

    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR IMPACTO AMBIENTAL*/
    insertarImpactoAmbiental() {
      if (this.nueva != "" || this.siglas != "") {
        axios
          .post("impactoAmbientalController.php", {
            nueva: this.nueva,
            siglas: this.siglas,
          })
          .then((response) => {
            console.log(response.data);
            if (!response.data[0] == false) {
              this.myModalCRUD.hide();
              this.consultarImpactoAmbiental();
              // this.myModal.hide();
              //alert('Alta exitosa..');
              Swal.fire({
                position: "center",
                icon: "success",
                title: "¡Guardado!",
                text: "El Aspecto Ambiental se guardó correctamente",
                showConfirmButton: false,
                timer: 1500,
              });
              ////Reseteo las variables despues de insertar
              this.nueva = "";
              this.siglas = "";
            } else {
              alert("Impacto ambiental insertado con éxito.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son obligatorios");
      }
    },

    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR FUENTE*/
    insertarFuente() {
      if (this.nueva != "" && this.siglas != "") {
        axios
          .post("fuentesController.php", {
            nueva: this.nueva,
            siglas: this.siglas,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.nueva = "";
              this.siglas = "";
              // this.myModalCRUD.hide()
              this.consultarFuentes();
              this.myModal.hide();
              alert("Alta exitosa..");
            } else {
              alert("La inserción de Fuente, no se realizo correctamente.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son obligatorios");
      }
    },

    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR ÁREAS*/
    insertarArea() {
      axios
        .post("areasController.php", {
          nueva: this.nueva,
          siglas: this.siglas,
        })
        .then((response) => {
          console.log(response.data);
          if (!response.data[0] == false) {
            this.myModalCRUD.hide();
            this.consultarAreas();
          } else {
            alert("La inserción de Área, no se realizo correctamente.");
          }
        })
        .catch((error) => {
          //console.log('Erro :-('+error)
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR DEPARTAMENTO*/
    insertarDepartamento() {
      if (this.nueva != "" && this.siglas != "") {
        axios
          .post("departamentosController.php", {
            nueva: this.nueva,
            siglas: this.siglas,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.myModalCRUD.hide();
              this.consultarDepartamentos();
              this.siglas = "";
            } else {
              alert("La inserción, no se realizo correctamente.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Nombre y Siglas son requeridos");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR METODOLOGIA*/
    insertarMetodologia() {
      axios
        .post("metodologiasController.php", {
          nueva: this.nueva,
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0] == true) {
            this.myModalCRUD.hide();
            this.consultarMetodologias();
          } else {
            alert("La inserción Metodologías, no se realizo correctamente.");
          }
        })
        .catch((error) => {
          //console.log('Erro :-('+error)
        })
        .finally(() => {});
    },

    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR RESPONSABLE*/
    insertarResponsable() {
      if (
        this.nuevoResponsable == true &&
        this.nombre != "" &&
        this.numero_nomina != "" &&
        this.correo != "" &&
        this.telefono != ""
      ) {
        axios
          .post("responsablesController.php", {
            nombre: this.nombre,
            numero_nomina: this.numero_nomina,
            correo: this.correo,
            telefono: this.telefono,
            financiero: this.financiero,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.consultarResponsables();
              this.selectResponsable = "";
              this.nombre = "";
              this.numero_nomina = "";
              this.correo = "";
              this.telefono = "";
              this.financiero = false;
              this.nuevoResponsable = false;
            } else {
              alert("La inserción Responsable, no se realizo correctamente.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos de nuevo Responsable son obligatorios");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR OBJETIVO*/
    insertarObjetivo() {
      console.log(this.nueva);
      if (this.nueva != "" && this.siglas != "" && this.select_pilar != "") {
        axios
          .post("objetivosController.php", {
            nueva: this.nueva,
            siglas: this.siglas,
            id_pilar: this.select_pilar,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              // this.myModalCRUD.hide()
              this.consultarObjetivosRelacional();
              alert("Alta exitosa..");
              this.myModal.hide();
              this.siglas = "";
              this.nueva = "";
              this.select_pilar = "";
            } else {
              alert("La inserción, no se realizo correctamente.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son requeridos");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR PILAR*/
    insertarPilar() {
      if (this.nueva != "" && this.siglas != "" && this.select_mision != "") {
        axios
          .post("pilaresController.php", {
            nueva: this.nueva,
            siglas: this.siglas,
            id_mision: this.select_mision,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              //this.myModalCRUD.hide()
              this.consultarMisionesRelacional();

              alert("Alta exitosa..");
              this.myModal.hide();
              this.nueva = "";
              this.siglas = "";
              this.select_mision = "";
            } else {
              alert("La inserción Pilar, no se realizo correctamente.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son requeridos");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR PILAR*/
    insertarMision() {
      if (this.nueva != "") {
        axios
          .post("misionesController.php", {
            nueva: this.nueva,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              //this.myModalCRUD.hide
              this.myModal.hide();
              alert("Alta exitosa..");
              this.consultarMisiones();
              this.nueva = "";
            } else {
              alert("La inserción Mision, no se realizo correctamente.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son requeridos");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR PLANTA*/
    actualizarPlanta() {
      if (this.selectPlanta != "") {
        axios
          .put("plantasController.php", {
            idPlanta: this.id,
            nuevoNombre: this.nuevoNombre,
            siglas: this.siglas,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.myModalCRUD.hide();
              this.consultarPlantas();
              ((this.selectPlanta = ""),
                (this.id = ""),
                (this.nuevoNombre = ""));
            } else {
              alert("No se actualizo.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Selecione la planta a eliminar");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR AREA*/
    actualizarArea() {
      if (this.selectArea != "") {
        axios
          .put("areasController.php", {
            id: this.id,
            nuevo: this.nuevoNombre,
            siglas: this.siglas,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.myModalCRUD.hide();
              this.consultarAreas();
              ((this.selectArea = ""), (this.id = ""), (this.nuevoNombre = ""));
              this.siglas;
            } else {
              alert("No se actualizo.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Selecione la planta a eliminar");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR DEPARTAMENTO*/
    actualizarDepartamento() {
      if (this.selectDepartamento != "") {
        axios
          .put("departamentosController.php", {
            id: this.id,
            nuevo: this.nuevoNombre,
            siglas: this.siglas,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.myModalCRUD.hide();
              this.consultarDepartamentos();
              ((this.selectDepartamento = ""),
                (this.id = ""),
                (this.nuevoNombre = ""));
            } else {
              alert("No se actualizo.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Selecione la planta a eliminar");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR METODOLOGIA*/
    actualizarMetodologia() {
      if (this.selectMetodologia != "") {
        axios
          .put("metodologiasController.php", {
            id: this.id,
            nuevo: this.nuevoNombre,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.myModalCRUD.hide();
              this.consultarMetodologias();
              ((this.selectMetodologia = ""),
                (this.id = ""),
                (this.nuevoNombre = ""));
            } else {
              alert("No se actualizó la Metodología.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Selecione la metodología a eliminar");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR RESPONSABLE*/
    actualizandoResponsable() {
      axios
        .put("responsablesController.php", {
          nombre: this.nombre,
          numero_nomina: this.numero_nomina,
          correo: this.correo,
          telefono: this.telefono,
          financiero: this.financiero,
          id: this.id,
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0] == true) {
            this.consultarResponsables();
            this.nombre = "";
            this.numero_nomina = "";
            this.correo = "";
            this.telefono = "";
            this.financiero = false;
            this.id = "";
            this.actualizarResponsable = false;
            this.nuevoResponsable = false;
            this.selectResponsable = "";
            alert("Se actualizo correctamente");
          } else {
            alert("No se actualizó la Metodología.");
          }
        })
        .catch((error) => {
          //console.log('Erro :-('+error)
        })
        .finally(() => {});
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR OBJETIVO*/
    actualizarObjetivo() {
      if (
        this.nuevoNombre != "" &&
        this.siglas != "" &&
        this.select_pilar != ""
      ) {
        axios
          .put("objetivosController.php", {
            id: this.id,
            nombre: this.nuevoNombre,
            siglas: this.siglas,
            id_pilar: this.select_pilar,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.myModalCRUD.hide();
              this.consultarObjetivosRelacional();
              this.nuevoNombre = "";
              this.siglas = "";
              this.id = "";
              this.select_pilar = "";
              this.checkObjetivos = [];
            } else {
              alert("No se actualizo el Objetivo.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son requeridos para poder actualizar.");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR IMPACTO AMBIENTAL*/
    actualizarImpactoAmbiental() {
      if (this.nuevoNombre != "" && this.siglas != "") {
        axios
          .put("impactoAmbientalController.php", {
            id: this.id,
            nueva: this.nuevoNombre,
            siglas: this.siglas,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.checkImpactoAmbiental[0] =
                this.id + "<->" + this.nuevoNombre + " (" + this.siglas + ")"; //Seleccionado nuevamente el impacto, despues de actualizarlo
              this.myModalCRUD.hide();
              this.consultarImpactoAmbiental();
              this.id = "";
              this.nuevoNombre = "";
              this.siglas = "";
              Swal.fire({
                position: "center",
                icon: "success",
                title: "¡Actualizado!",
                text: "El aspecto se actualizó correctamente",
                showConfirmButton: false,
                timer: 1500,
              });
            } else {
              Swal.fire({
                position: "center",
                icon: "error",
                title: "Error",
                text: "No se actualizó el aspecto.",
                showConfirmButton: false,
                timer: 1500,
              });
              console.log("");
            }
          })
          .catch((error) => {
            console.log("Erro :-(" + error);
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son requeridos para poder actualizar.");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR IMPACTO AMBIENTAL SSYMA*/
    actualizarImpactoAmbientalSSyMA() {
      /*if (this.nuevoNombre != '') {*/
      console.log("this.id", this.id);
      axios
        .put("impactoAmbientalControllerSSyMA.php", {
          /*  nuevoNombre: this.nuevoNombre,
        cantidad: this.cantidad,
        unidadMedida: this.unidadMedida */
          id: this.id,
          aspecto: this.aspecto,
          unidad: this.unidad,
          clasificacion: this.clasificacion,
          ciclo: this.ciclo,
          entradas_salidas: this.entradas_salidas,
          impacto: this.impacto,
          requisito: this.requisito,
          alcance: this.alcance,
          CO2: this.CO2,
          CH4: this.CH4,
          NO2: this.NO2,
          CO2CO2e: this.CO2CO2e,
          CH4CO2e: this.CH4CO2e,
          N2OCO2e: this.N2OCO2e,
          e_s: this.e_s,
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0] == true) {
            this.myModal.hide();
            this.consultarImpactoAmbientalSSyMA();
            console.log("respuestaactializa", response.data);
            /* 
          this.id = ''
          this.nuevoNombre = '' */
            Swal.fire({
              position: "center",
              icon: "success",
              title: "¡Actualizado!",
              text: "El aspecto se actualizó correctamente",
              showConfirmButton: false,
              timer: 1500,
            });
          } else {
            Swal.fire({
              position: "center",
              icon: "error",
              title: "Error",
              text: "No se actualizó el aspecto.",
              showConfirmButton: false,
              timer: 1500,
            });
            console.log("");
          }
        })
        .catch((error) => {
          //console.log('Erro :-('+error)
        })
        .finally(() => {});
      /*} else {
        alert("Todos los campos son requeridos para poder actualizar.")
      } */
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR IMPACTO AMBIENTAL*/
    actualizarFuente() {
      if (this.nuevoNombre != "" && this.siglas != "") {
        axios
          .put("fuentesController.php", {
            id: this.id,
            nuevo: this.nuevoNombre,
            siglas: this.siglas,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.myModal.hide();
              this.consultarFuentes();
              this.id = "";
              this.nuevoNombre = "";
              this.siglas = "";
              alert("Se actualizo correctamente.");
            } else {
              alert("No se actualizo la Fuente.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son requeridos para poder actualizar.");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR MISION*/
    actualizarMision() {
      if (this.nueva != "") {
        axios
          .put("misionesController.php", {
            id: this.id,
            nuevo: this.nueva,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.myModal.hide();
              this.consultarMisiones();
              this.consultarMisionesRelacional();
              this.id = "";
              this.nueva = "";
              alert("Se actualizo correctamente.");
            } else {
              alert("No se actualizo la Mision.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son requeridos para poder actualizar.");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR ESTANDARES*/
    actualizarEstandaresCO2() {
      if (
        this.nuevoNombre != "" &&
        this.cantidad != "" &&
        this.unidadMedida != ""
      ) {
        axios
          .put("estandaresCO2Controller.php", {
            id: this.id,
            nuevo: this.nuevoNombre,
            cantidad: this.cantidad,
            unidadMedida: this.unidadMedida,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.myModal.hide();
              this.consultarEstandaresCO2();
              this.id = "";
              this.nuevoNombre = "";
              this.cantidad = "";
              this.unidadMedida = "";
              alert("Se actualizo correctamente.");
            } else {
              alert("No se actualizo el Objetivo.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son requeridos para poder actualizar.");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR PILARES*/
    actualizarPilares() {
      if (
        this.nuevoNombre != "" &&
        this.siglas != "" &&
        this.misionLigada != ""
      ) {
        axios
          .put("pilaresController.php", {
            id: this.id,
            nuevo: this.nuevoNombre,
            siglas: this.siglas,
            misionLigada: this.misionLigada,
            n_mision: this.n_mision,
            id_mision_ligada: this.id_mision_ligada,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.myModal.hide();
              this.consultarObjetivosRelacional();
              this.consultarMisionesRelacional();
              this.id = "";
              this.nuevoNombre = "";
              this.misionLigada = "";
              this.siglas = "";
              this.n_mision = "";
              this.id_mision_ligada = "";

              alert("Se actualizo correctamente.");
            } else {
              alert("No se actualizo el Pilar.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son requeridos para poder actualizar.");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ACTUALIZAR PILARES*/
    actualizarObjetivos() {
      if (
        this.nuevoNombre != "" &&
        this.siglas != "" &&
        this.select_pilar != ""
      ) {
        // console.log("ID: "+this.id+"Nombre: "+this.nuevoNombre+"Siglas: "+this.siglas+"ID_Pilar"+this.select_pilar)
        axios
          .put("objetivosController.php", {
            id: this.id,
            nuevo: this.nuevoNombre,
            siglas: this.siglas,
            select_pilar: this.select_pilar,
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.myModal.hide();
              this.consultarObjetivos();
              //this.consultarObjetivosRelacional()
              this.id = "";
              this.nuevoNombre = "";
              this.siglas = "";
              this.cantidad = "";
              alert("Se actualizo correctamente.");
            } else {
              alert("No se actualizo el Objetivo.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      } else {
        alert("Todos los campos son requeridos para poder actualizar.");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR PLANTA*/
    eliminarPlanta() {
      const id_nombre_planta = this.selectPlanta.split("<->");
      this.id = id_nombre_planta[0];
      var nombre_planta = id_nombre_planta[1];
      console.log(this.selectPlanta);
      if (this.selectPlanta != "") {
        if (confirm("¿Desea eliminar la planta " + nombre_planta + "?")) {
          axios
            .delete("plantasController.php", {
              data: {
                id: this.id,
              },
            })
            .then((response) => {
              console.log(response.data);
              if (response.data[0] == true) {
                this.selectPlanta = "";
                this.myModalCRUD.hide();
                this.consultarPlantas();
                this.id = "";
              } else {
                alert("No se elimino.");
              }
            })
            .catch((error) => {
              //console.log('Erro :-('+error)
            })
            .finally(() => {});
        }
      } else {
        alert("Selecione la planta a eliminar");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR PLANTA*/
    eliminarMision(id) {
      if (
        confirm(
          "¿Desea eliminar la mision? \n Se eliminara pilares y objetivos ligados",
        )
      ) {
        axios
          .delete("misionesController.php", {
            data: {
              id: id,
            },
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              // this.myModalCRUD.hide()
              console.log("se elimino correctamente");
              this.consultarMisiones();
              this.consultarMisionesRelacional();
              this.consultarObjetivosRelacional();
              this.id = "";
            } else {
              alert("No se elimino.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR PLANTA*/
    eliminarPilar(id) {
      if (confirm("¿Desea eliminar el Pilar?")) {
        axios
          .delete("pilaresController.php", {
            data: {
              id: id,
            },
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              // this.myModalCRUD.hide()
              this.consultarMisionesRelacional();
              this.consultarObjetivosRelacional();
              this.id = "";
            } else {
              alert("No se elimino.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR AREA*/
    eliminarArea() {
      const id_nombre_area = this.selectArea.split("<->");
      this.id = id_nombre_area[0];
      var nombre = id_nombre_area[1];
      console.log(this.selectArea);
      if (this.selectArea != "") {
        if (confirm("¿Desea eliminar la área " + nombre + "?")) {
          axios
            .delete("areasController.php", {
              data: {
                id: this.id,
              },
            })
            .then((response) => {
              console.log(response.data);
              if (response.data[0] == true) {
                this.selectArea = "";
                this.myModalCRUD.hide();
                this.consultarAreas();
                this.id = "";
              } else {
                alert("No se elimino.");
              }
            })
            .catch((error) => {
              //console.log('Erro :-('+error)
            })
            .finally(() => {});
        }
      } else {
        alert("Selecione la planta a eliminar");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR DEPARTAMENTOS*/
    eliminarDepartamento() {
      const id_nombre_area = this.selectDepartamento.split("<->");
      this.id = id_nombre_area[0];
      var nombre = id_nombre_area[1];
      console.log(this.selectDepartamento);
      if (this.selectDepartamento != "") {
        if (confirm("¿Desea eliminar Departamento: " + nombre + "?")) {
          axios
            .delete("departamentosController.php", {
              data: {
                id: this.id,
              },
            })
            .then((response) => {
              console.log(response.data);
              if (response.data[0] == true) {
                this.selectDepartamento = "";
                this.myModalCRUD.hide();
                this.consultarDepartamentos();
                this.id = "";
              } else {
                alert("No se elimino.");
              }
            })
            .catch((error) => {
              //console.log('Erro :-('+error)
            })
            .finally(() => {});
        }
      } else {
        alert("Selecione la planta a eliminar");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR METODOLOGIAS*/
    eliminarMetodologia() {
      const id_nombre_area = this.selectMetodologia.split("<->");
      this.id = id_nombre_area[0];
      var nombre = id_nombre_area[1];
      console.log(this.selectMetodologia);
      if (this.selectMetodologia != "") {
        if (confirm("¿Desea eliminar la Metodología: " + nombre + "?")) {
          axios
            .delete("metodologiasController.php", {
              data: {
                id: this.id,
              },
            })
            .then((response) => {
              console.log(response.data);
              if (response.data[0] == true) {
                this.selectMetodologia = "";
                this.myModalCRUD.hide();
                this.consultarMetodologias();
                this.id = "";
              } else {
                alert("No se elimino la Metodología.");
              }
            })
            .catch((error) => {
              //console.log('Erro :-('+error)
            })
            .finally(() => {});
        }
      } else {
        alert("Selecione la planta a eliminar");
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR FUENTE*/
    eliminarFuente(id) {
      if (confirm("¿Desea eliminar la fuente?")) {
        axios
          .delete("fuentesController.php", {
            data: {
              id: id,
            },
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.consultarFuentes();
            } else {
              alert("No se elimino.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR RESPONSABLE*/
    eliminarResponsable() {
      const id_nombre_responsable = this.selectResponsable.split("<->");
      this.id = id_nombre_responsable[0];
      var nombre = id_nombre_responsable[1];
      console.log(this.selectResponsable);
      if (this.selectResponsable != "") {
        if (confirm("¿Desea eliminar al Responsable: " + nombre + "?")) {
          axios
            .delete("responsablesController.php", {
              data: {
                idResponsable: this.id,
              },
            })
            .then((response) => {
              console.log(response.data);
              if (response.data[0] == true) {
                this.consultarResponsables();
                this.nombre = "";
                this.numero_nomina = "";
                this.correo = "";
                this.telefono = "";
                this.id = "";
                this.actualizarResponsable = false;
                this.nuevoResponsable = false;
                this.selectResponsable = "";
              } else {
                alert("No se elimino al Responsable.");
              }
            })
            .catch((error) => {
              //console.log('Erro :-('+error)
            })
            .finally(() => {});
        }
      } else {
        alert("Selecione la planta a eliminar");
      }
    },

    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR RESPONSABLE*/
    eliminarObjetivo(id) {
      if (confirm("¿Desea eliminar el Objetivo?")) {
        axios
          .delete("objetivosController.php", {
            data: {
              id: id,
            },
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.consultarObjetivosRelacional();
              this.id = "";
            } else {
              alert("No se elimino al Responsable.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      }
    },
    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR IMPACTO AMBIENTAL SSYMA*/
    eliminarImpactoAmbientalSSyMA(index) {
      var impacto = this.impactoAmbientalSSyMA[index];
      console.log("impacto", impacto);
      this.id = impacto.id;
      id = this.id;
      console.log("ELIMINAR ", id);

      Swal.fire({
        title: "¿Está seguro?",
        text: "No podrás revertir esta acción",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
        reverseButtons: true,
        confirmButtonColor: "#f24f4fff",
      }).then((result) => {
        if (result.isConfirmed) {
          // Aquí va el código para eliminar el Impacto Ambiental
          axios
            .delete("impactoAmbientalControllerSSyMA.php", {
              data: {
                id: id,
              },
            })
            .then((response) => {
              console.log(response.data);
              if (response.data[0] == true) {
                this.consultarImpactoAmbientalSSyMA();
                /* this.id = ''
              this.nuevoNombre = '' */
              } else {
                alert("No se elimino al Responsable.");
              }
            })
            .catch((error) => {
              console.log("Erro :-(" + error);
            });
          Swal.fire({
            title: "Eliminado!",
            text: "El Aspecto Ambiental ha sido eliminado.",
            icon: "success",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
    },
    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR IMPACTO AMBIENTAL*/
    eliminarImpactoAmbiental() {
      const id = this.checkImpactoAmbiental[0].split("<->")[0];

      console.log("ELIMINAR ", id);

      Swal.fire({
        title: "¿Está seguro?",
        text: "No podrás revertir esta acción",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
        reverseButtons: true,
        confirmButtonColor: "#f24f4fff",
      }).then((result) => {
        if (result.isConfirmed) {
          // Aquí va el código para eliminar el Impacto Ambiental
          axios
            .delete("impactoAmbientalController.php", {
              data: {
                id: id,
              },
            })
            .then((response) => {
              console.log(response.data);
              if (response.data[0] == true) {
                this.consultarImpactoAmbiental();
                this.checkImpactoAmbiental = [];
              } else {
                alert("No se elimino el.");
              }
            })
            .catch((error) => {
              console.log("Erro :-(" + error);
            });
          Swal.fire({
            title: "Eliminado!",
            text: "El Aspecto Ambiental ha sido eliminado.",
            icon: "success",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
    },
    /*/////////////////////////////////////////////////////////////////////////////////ELIMINAR RESPONSABLE*/
    eliminarEstandares(id) {
      if (confirm("¿Desea eliminar el Estandar ?")) {
        axios
          .delete("estandaresCO2Controller.php", {
            data: {
              id: id,
            },
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.consultarEstandaresCO2();
              this.id = "";
            } else {
              alert("No se elimino al Responsable.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      }
    },
    eliminarProyecto(id, nombre_proyecto) {
      if (confirm("¿Desea eliminar el Proyecto '" + nombre_proyecto + "'?")) {
        axios
          .delete("proyectosController.php", {
            data: {
              id: id,
            },
          })
          .then((response) => {
            console.log(response.data);
            if (response.data[0] == true) {
              this.consultarProyectos();
              this.id = "";
              alert(
                "Se elimino Correctamente el proyecto '" +
                  nombre_proyecto +
                  "'.",
              );
            } else {
              alert("No se elimino el proyecto '" + nombre_proyecto + "'.");
            }
          })
          .catch((error) => {
            //console.log('Erro :-('+error)
          })
          .finally(() => {});
      }
    },
    verificarCantidadDirectosPilares() {
      const directoIndices = [];
      // Encuentra los índices de los elementos 'directo'
      this.selectPilar.forEach((item, index) => {
        if (item === "directo") {
          directoIndices.push(index);
        }
      });

      if (directoIndices.length > 1) {
        // Si hay más de un 'directo', deseleccionar el último 'directo'
        const lastIndex = directoIndices.pop();
        this.selectPilar[lastIndex] = "indirecto";
        alert("No puedo tener dos Pilares Directos, solo uno");
      }
    },
    verificarCantidadDirectosObjetivos() {
      const directoIndices = [];
      // Encuentra los índices de los elementos 'directo'
      this.selectObjetivo.forEach((item, index) => {
        if (item === "directo") {
          directoIndices.push(index);
        }
      });

      if (directoIndices.length > 1) {
        // Si hay más de un 'directo', deseleccionar el último 'directo'
        const lastIndex = directoIndices.pop();
        this.selectObjetivo[lastIndex] = "indirecto";
        alert("No puedo tener dos Objetivos Directos, solo uno");
      }
    },
    /*////////////////////////////////////////////////////////////////////////////////////////////////*/
    crearResponsable() {
      this.nuevoResponsable = true;
      this.actualizarResponsable = false;
      this.nombre = "";
      this.numero_nomina = "";
      this.correo = "";
      this.telefono = "";
    },
    agregarFilaImpactosNuevos() {
      this.filasImpactosNuevos({
        diagrama: "",
        tipo: "",
        concepto: "",
        alcance: "",
        cantidad: 0,
        um: "",
        tco2: 0,
        referencia: "",
      });
    },
    eliminarFilaImpactosNuevos(index) {
      if (this.filasImpactosNuevos.length > 1) {
        this.filasImpactosNuevos.splice(index, 1);
      } else {
        this.filasImpactosNuevos[0] = {
          diagrama: "",
          tipo: "",
          concepto: "",
          alcance: "",
          cantidad: 0,
          um: "",
          tco2: 0,
          referencia: "",
        };
      }
    },
    consultaImpactosAmbientalesConDatos(id) {
      console.log("Proyecto ID: ", id);
      axios
        .get("impactoAmbientalController.php", {
          params: {
            accion: "impactos con datos",
            id_proyecto: id,
          },
        })
        .then((response) => {
          if (response.data[0] === true) {
            this.impactosConDatos = response.data[1].map(
              (elementos) => elementos.id + "<->" + elementos.nombre,
            );
            console.log("Response impacto", response.data);
            console.log("Proyecto ID: ", id);
          } else {
            console.log(
              "No se realizo la consulta Impactos Ambientales con datos",
              response.data,
            );
          }
        })
        .catch((error) => {
          console.log("Error en consultaImpactosAmbientalesConDatos: " + error);
        });
    },
    async consultaProyectoIDActualizar(id) {
      try {
        const response = await axios.post("proyectosController.php", {
          id_proyecto: id,
        });

        console.log("RESPUESTA CONSULTA PROYECTO", response.data[0]);

        if (response.data[0][1] == true) {
          let proyecto = response.data[0][0][0];
          console.log("PROYECTO RECUPERADO: ", proyecto);

          if (
            typeof response.data[0][4] === "object" &&
            !Array.isArray(response.data[0][4]) &&
            response.data[0][4] !== null
          ) {
            this.selectFuente =
              response.data[0][4].id +
              "<->" +
              response.data[0][4].nombre +
              "<->" +
              response.data[0][4].siglas;
          }
          if (
            typeof response.data[0][6] === "object" &&
            !Array.isArray(response.data[0][6]) &&
            response.data[0][6] !== null
          ) {
            this.selectPlanta =
              response.data[0][6].id +
              "<->" +
              response.data[0][6].nombre +
              "<->" +
              response.data[0][6].siglas;
          }
          if (
            typeof response.data[0][8] === "object" &&
            !Array.isArray(response.data[0][8]) &&
            response.data[0][8] !== null
          ) {
            this.selectArea =
              response.data[0][8].id +
              "<->" +
              response.data[0][8].nombre +
              "<->" +
              response.data[0][8].siglas;
          }
          if (
            typeof response.data[0][10] === "object" &&
            !Array.isArray(response.data[0][10]) &&
            response.data[0][10] !== null
          ) {
            this.selectDepartamento =
              response.data[0][10].id +
              "<->" +
              response.data[0][10].nombre +
              "<->" +
              response.data[0][10].siglas;
          }
          if (
            typeof response.data[0][12] === "object" &&
            !Array.isArray(response.data[0][12]) &&
            response.data[0][12] !== null
          ) {
            this.selectMetodologia =
              response.data[0][12].id + "<->" + response.data[0][12].nombre;
          }
          if (
            typeof response.data[0][14] === "object" &&
            !Array.isArray(response.data[0][14]) &&
            response.data[0][14] !== null
          ) {
            this.selectResponsable =
              response.data[0][14].id + "<->" + response.data[0][14].nombre;
          }

          if (
            Array.isArray(response.data[0][19]) &&
            response.data[0][19] !== null
          ) {
            this.checkObservadores = [];
            for (let index = 0; index < response.data[0][19].length; index++) {
              if (response.data[0][19][index].nombre !== "Pte") {
                this.checkObservadores.push(
                  response.data[0][19][index].nombre +
                    "<->" +
                    response.data[0][19][index].numero_nomina,
                );
              }
            }
          }

          let separando = proyecto.fecha.split("-");
          let ordenado = separando[2] + "-" + separando[1] + "-" + separando[0];
          this.fecha_alta = ordenado;
          this.fechaAltaProyecto = separando;
          this.nombre_proyecto = proyecto.nombre_proyecto;

          this.valoresCheck = proyecto.valores
            ? JSON.parse(proyecto.valores)
            : [];
          this.presupuestado = proyecto.presupuestado === "Presupuestado";
          this.colorPresupuestado = this.presupuestado;

          let impacto_ambientales = proyecto.impacto_ambiental
            ? JSON.parse(proyecto.impacto_ambiental)
            : [];
          let emisiones_alcances_raw =
            proyecto.alcance || proyecto.impacto_ambiental_emisiones;
          let emisiones_alcances = emisiones_alcances_raw
            ? JSON.parse(emisiones_alcances_raw)
            : [];
          let diagramas = proyecto.diagrama_proceso
            ? JSON.parse(proyecto.diagrama_proceso)
            : [];
          let tipos = proyecto.tipo ? JSON.parse(proyecto.tipo) : [];
          let cantidades = proyecto.cantidad
            ? JSON.parse(proyecto.cantidad)
            : [];
          let referencias = proyecto.referencia
            ? JSON.parse(proyecto.referencia)
            : [];

          let eads_crudo = proyecto.id_eads ? JSON.parse(proyecto.id_eads) : [];
          let ids_eads = Array.isArray(eads_crudo) ? eads_crudo : [];

          let impactos_reconstruidos = [];

          if (
            impacto_ambientales.length > 0 &&
            !impacto_ambientales.some(
              (imp) => imp === "Sin Impacto" || imp === "",
            )
          ) {
            for (let i = 0; i < impacto_ambientales.length; i++) {
              let conceptoCrudo = impacto_ambientales[i] || "";
              let alcance =
                emisiones_alcances[i] !== null &&
                emisiones_alcances[i] !== undefined
                  ? String(emisiones_alcances[i])
                  : "";
              let conceptoPuro = conceptoCrudo;
              let umExtraida = "";

              if (conceptoCrudo.includes("->")) {
                let partes = conceptoCrudo.split("->");
                conceptoPuro = partes[0].trim();
                if (!alcance) alcance = partes[1].trim();
              }

              let matchUM = conceptoPuro.match(/\(([^)]+)\)/);
              if (matchUM) {
                umExtraida = matchUM[1].trim();
                conceptoPuro = conceptoPuro.replace(/\([^)]+\)/g, "").trim();
              }

              if (alcance.toLowerCase().includes("alcance")) {
                alcance = alcance.replace(/Alcance/i, "").trim();
              }

              impactos_reconstruidos.push({
                id: null,
                id_eads: ids_eads[i] || null,
                diagrama: diagramas[i] || "",
                tipo: tipos[i] || "",
                concepto: conceptoPuro,
                alcance: alcance,
                cantidad: cantidades[i] ? parseFloat(cantidades[i]) : 0,
                um: umExtraida,
                co2: 0,
                referencia: referencias[i] || "",
              });
            }
          }

          if (impactos_reconstruidos.length > 0) {
            this.emisiones_aspectos_ambientales_proyecto_ead =
              impactos_reconstruidos;
          } else {
            this.emisiones_aspectos_ambientales_proyecto_ead = [
              {
                id: null,
                id_eads: null,
                diagrama: "",
                tipo: "",
                concepto: "",
                alcance: "",
                cantidad: 0,
                um: "",
                co2: 0,
                referencia: "",
              },
            ];
          }

          let mesProyecto = parseInt(this.fechaAltaProyecto[1]);
          let anioProyecto = parseInt(this.fechaAltaProyecto[2]);
          if (
            mesProyecto >= 7 &&
            anioProyecto >= 2025 &&
            this.hayDatos == false
          ) {
            this.calculandoMesesDesdeFechaCredaEnProyecto();
          }

          const limpiarCadena = (str) => {
            if (!str) return "";
            return str
              .toString()
              .replace(/["'()]/g, "")
              .replace(/\s+/g, " ")
              .trim()
              .toLowerCase();
          };

          const parsearSeguro = (campo) => {
            if (!campo) return [];
            if (Array.isArray(campo)) return campo;
            try {
              let p = JSON.parse(campo);
              return Array.isArray(p) ? p : [p];
            } catch (e) {
              return [campo];
            }
          };

          let savedMisiones = parsearSeguro(proyecto.misiones);
          let savedPilares = parsearSeguro(proyecto.pilares);
          let savedObjetivos = parsearSeguro(proyecto.objetivos);

          if (this.misiones.length === 0) {
            const resMisiones = await axios.get("misionesController.php");
            if (
              resMisiones.data &&
              resMisiones.data[0] &&
              resMisiones.data[0][0]
            ) {
              this.misiones = resMisiones.data[0][0];
            }
          }

          this.checkMisiones = [];
          this.misiones.forEach((m) => {
            let coincide = savedMisiones.some(
              (sm) =>
                limpiarCadena(sm) === limpiarCadena(m.nombre) ||
                limpiarCadena(sm).includes(limpiarCadena(m.nombre)),
            );
            if (
              !coincide &&
              savedMisiones.length === 0 &&
              this.misiones.length > 0
            ) {
              coincide = true;
            }
            if (coincide) {
              this.checkMisiones.push(m.id + "<->" + m.nombre);
            }
          });

          if (this.checkMisiones.length > 0) {
            let misiones_ids = this.checkMisiones.map((m) => m.split("<->")[0]);

            const resPilares = await axios.post("pilaresController.php", {
              idsMisiones: misiones_ids,
            });

            if (
              resPilares.data &&
              resPilares.data[0] &&
              resPilares.data[0][1] == true
            ) {
              this.pilares = resPilares.data[0][0];
              this.selectPilar = new Array(this.pilares.length).fill("");
              this.checkPilares = [];
              let ids_pilares_detectados = [];

              this.pilares.forEach((pilar, index) => {
                let coincidePilar = savedPilares.some((sp) => {
                  let sLim = limpiarCadena(sp);
                  return (
                    sLim.includes(limpiarCadena(pilar.nombre)) ||
                    (pilar.siglas && sLim.includes(limpiarCadena(pilar.siglas)))
                  );
                });

                if (coincidePilar) {
                  let valorCheckPilar =
                    pilar.id +
                    "<->" +
                    pilar.nombre +
                    "<->" +
                    pilar.siglas +
                    "<->" +
                    (index + 1);
                  this.checkPilares.push(valorCheckPilar);
                  ids_pilares_detectados.push(pilar.id);
                }
              });

              this.idsPilares = ids_pilares_detectados;

              // 4. Consultar y Marcar Objetivos
              if (this.checkPilares.length > 0) {
                const resObjetivos = await axios.post(
                  "objetivosController.php",
                  {
                    idsPilares: this.idsPilares,
                  },
                );

                if (
                  resObjetivos.data &&
                  resObjetivos.data[0] &&
                  resObjetivos.data[0][1] == true
                ) {
                  this.objetivos = resObjetivos.data[0][0];
                  this.selectObjetivo = new Array(this.objetivos.length).fill(
                    "",
                  );
                  this.checkObjetivos = [];
                  this.idsObjetivos = [];

                  this.objetivos.forEach((obj, index) => {
                    let objGuardado = savedObjetivos.find((so) => {
                      let sLim = limpiarCadena(so);
                      return sLim.includes(limpiarCadena(obj.nombre));
                    });

                    if (objGuardado) {
                      let valorCheckObj =
                        obj.id +
                        "<->" +
                        obj.nombre +
                        "<->" +
                        obj.id_pilares +
                        "<->" +
                        obj.siglas +
                        "<->" +
                        (index + 1);
                      this.checkObjetivos.push(valorCheckObj);

                      this.idsObjetivos.push(obj.id);
                      this.idsObjetivos.push(String(obj.id));

                      let esDirecto = objGuardado
                        .toLowerCase()
                        .includes("directo");
                      this.selectObjetivo[index] = esDirecto
                        ? "directo"
                        : "indirecto";
                    }
                  });
                }
              }
            }
          }
        } else {
          alert("La consulta de proyectos no se realizó correctamente.");
        }
      } catch (error) {
        console.log("Error consultaProyectoIDActualizar :-(" + error);
      }
    },
    verificarImpacto(impacto) {
      let impactosConDatos = this.impactosConDatos;
      //console.log("Contiene Datos",this.impactosConDatos, this.impactosConDatos.includes(impacto))
      //console.log("Impacto",impactosConDatos.includes(impacto))
      return impactosConDatos.includes(impacto);
    },
    //this.impactosConDatos
    abrirModal(modal, tipo, accion, id, nombre_proyecto) {
      this.impactosConDatos = [];
      this.tipo = tipo;
      this.accion = accion;

      if (modal == "Alta") {
        this.reiniciarVariables();

        this.actualizar_proyecto = false;
        this.titulo_modal = "Alta Proyecto";

        this.myModal = new bootstrap.Modal(
          document.getElementById("modal-alta-proyecto"),
        );
        this.myModal.show();

        this.consultarPlantas();
        this.consultarAreas();
        this.consultarDepartamentos();
        this.consultarMetodologias();
        this.consultarResponsables();
        this.consultarImpactoAmbiental();

        this.consultarTodosImpactosProyectosEAD();
        this.consultarImpactosAmbientalesOTS();
        this.consultarCalculadorafeOTS();

        this.consultarMisiones();
        this.consultarFuentes();
        this.consultarValores();
        this.buscarDocumentos("Alta Proyecto");
        this.incrementarMeses();
        this.consultarListaProyectosEAD();
        this.inicializarArreglosPlanMensual();
      } else if (modal == "Actualizar Proyecto") {
        this.reiniciarVariables();

        this.titulo_nombre_proyecto = nombre_proyecto;
        this.id_actualizar = id;
        this.actualizar_proyecto = true;
        this.titulo_modal = "Actualizar Proyecto";

        this.myModal = new bootstrap.Modal(
          document.getElementById("modal-alta-proyecto"),
        );
        this.myModal.show();

        this.consultaImpactosAmbientalesConDatos(id);
        this.consultarPlantas();
        this.consultarAreas();
        this.consultarDepartamentos();
        this.consultarMetodologias();
        this.consultarResponsables();
        this.consultarImpactoAmbiental();

        this.consultarTodosImpactosProyectosEAD();
        this.consultarImpactosAmbientalesOTS();
        this.consultarCalculadorafeOTS();

        this.consultarMisiones();
        this.consultarFuentes();
        this.consultarValores();
        this.consultarPlanMensualProyecto(id);
        setTimeout(() => {
          this.consultaProyectoIDActualizar(id);
        }, 200);
      } else if (modal == "CRUD") {
        this.myModalCRUD = new bootstrap.Modal(
          document.getElementById("modal-alta-crud"),
        );
        if (accion == "Crear") {
          this.select_pilar = "";
          this.siglas = "";
          this.myModalCRUD.show();
        } else if (accion == "Actualizar") {
          if (tipo == "Planta") {
            if (this.selectPlanta != "") {
              this.myModalCRUD.show();
              const id_nombre_planta = this.selectPlanta.split("<->"); //separando
              this.id = id_nombre_planta[0]; //recuperando nombre planta
              this.nuevoNombre = id_nombre_planta[1]; //recuperando nombre planta
              this.siglas = this.siglas = id_nombre_planta[2];
            } else {
              alert("Favor de seleccionar la Planta que actualizará");
            }
          }
          if (tipo == "Área") {
            console.log(this.selectArea);
            if (this.selectArea != "") {
              this.myModalCRUD.show();
              const id_nombre_area = this.selectArea.split("<->"); //separando
              this.id = id_nombre_area[0]; //recuperando ID
              this.nuevoNombre = id_nombre_area[1]; //recuperando Nombre
              this.siglas = id_nombre_area[2]; //recuperando Siglas
            } else {
              alert("Favor de seleccionar la Área que actualizará");
            }
          }
          if (tipo == "Departamento") {
            console.log(this.selectDepartamento);
            if (this.selectDepartamento != "") {
              this.myModalCRUD.show();
              const id_nombre = this.selectDepartamento.split("<->"); //separando
              this.id = id_nombre[0]; //recuperando nombre planta
              this.nuevoNombre = id_nombre[1]; //recuperando nombre planta
              this.siglas = id_nombre[2]; //recuperando siglas de departamento
            } else {
              alert("Favor de seleccionar la Departamento que actualizará");
            }
          }
          if (tipo == "Metodología") {
            console.log(this.selectMetodologia);
            if (this.selectMetodologia != "") {
              this.myModalCRUD.show();
              const id_nombre = this.selectMetodologia.split("<->"); //separando
              this.id = id_nombre[0]; //recuperando nombre planta
              this.nuevoNombre = id_nombre[1]; //recuperando nombre planta
            } else {
              alert("Favor de seleccionar la Departamento que actualizará");
            }
          }
          if (tipo == "Impacto Ambiental") {
            console.log(this.checkImpactoAmbiental);
            if (this.checkImpactoAmbiental.length == 1) {
              this.myModalCRUD.show();

              const impactoAmbiental =
                this.checkImpactoAmbiental[0].split("<->"); //separando id y nombre con siglas
              this.id = impactoAmbiental[0]; //recuperando ID

              const descripcion = impactoAmbiental[1]; //impacto ambiental con siglas
              const inicio = descripcion.lastIndexOf("(");
              const fin = descripcion.lastIndexOf(")");
              const unidadMedida = descripcion.substring(inicio + 1, fin); //recuperando siglas
              const impactoNombre = descripcion.substring(0, inicio).trim(); //recuperando nombre sin siglas
              console.log("Impacto Ambiental", impactoAmbiental);

              this.nuevoNombre = impactoNombre; //recuperando Nombre
              this.siglas = unidadMedida; //recuperando Siglas
            } else {
              alert("Seleccionar solo un Impacto Ambiental para actualizar");
            }
          }
          if (tipo == "Objetivo") {
            console.log(this.checkObjetivos);
            if (this.checkObjetivos != "") {
              if (this.checkObjetivos.length == 1) {
                this.myModalCRUD.show();
                const id_nombre_idpilar_siglas =
                  this.checkObjetivos[0].split("<->"); //separando
                this.id = id_nombre_idpilar_siglas[0]; //recuperando nombre planta
                this.nuevoNombre = id_nombre_idpilar_siglas[1]; //recuperando nombre planta*/
                this.select_pilar = id_nombre_idpilar_siglas[2];
                this.siglas = id_nombre_idpilar_siglas[3]; //recuperando nombre planta*/
              } else {
                alert("Seleccione solo un Objetivo para actualizar");
              }
            } else {
              alert("Favor de seleccionar el Objetivo que actualizará");
            }
          }
        }
      } else {
        alert("No encontramos esa modal");
      }
    },
    consultarPlanMensualProyecto(id) {
      axios
        .get("planMensualController.php", {
          params: {
            id: id,
          },
        })
        .then((response) => {
          console.log("Esta es la respuesta del controlador", response.data);
          if (response.data[1] === true) {
            console.log();
            if (response.data[0].length > 0) {
              console.log("Response", response.data[0].length);
              console.log("Response jajaj", response.data[0]);
              this.idsPlanMesual = response.data[0].map((items) => items.id);
              this.AnioXMes = response.data[0].map((items) => items.anio);
              this.MesXAnio = response.data[0].map((items) => items.mes);
              this.inputValorMensualCO = response.data[0].map(
                (items) => items.ahorro_co,
              );
              this.inputValorMensualAD = response.data[0].map(
                (items) => items.ahorro_d,
              );
              this.inputValorMensualAS = response.data[0].map(
                (items) => items.ahorro_s,
              );
              //this.mesesPresupuestados = response.data.map(item => item.mes_presupuestado == 1);
              //this.mesesPresupuestados = JSON.parse(response.data[0].map(items => items.mes_presupuestado))
              this.mesesPresupuestados = response.data[0].map(
                (item) => item.mes_presupuestado == 1,
              );
              //console.log("HOLAAAA", this.mesesPresupuestados)
              let todosVaciosCO = response.data[0].map(
                (items) => items.ahorro_co == "",
              );
              let todosVaciosHD = response.data[0].map(
                (items) => items.ahorro_d == "",
              );
              let todosVaciosHS = response.data[0].map(
                (items) => items.ahorro_s == "",
              );
              console.log(todosVaciosCO, todosVaciosHD, todosVaciosHS);
              console.log(
                todosVaciosCO == true &&
                  todosVaciosHD == true &&
                  todosVaciosHS == true,
              );
              this.hayDatos =
                todosVaciosCO == true &&
                todosVaciosHD == true &&
                todosVaciosHS == true;

              /*  let todosVaciosCO = response.data[0].every(item => item.ahorro_co === '')
            let todosVaciosHD = response.data[0].every(item => item.ahorro_d === '')
            let todosVaciosHS = response.data[0].every(item => item.ahorro_s === '')
 */
              console.log(todosVaciosCO, todosVaciosHD, todosVaciosHS);
              this.hayDatos = !(
                todosVaciosCO &&
                todosVaciosHD &&
                todosVaciosHS
              );
              console.log(this.hayDatos);
            } else {
              this.inicializarArreglosPlanMensual(); //Si no existen datos inicializarlos
            }
          } else {
            alert("No se consulto lo proyectado mes con mes");
          }
        })
        .catch((error) => {
          console.log("Error :-(", error);
        });
    },
    cerrarModal() {
      this.myModal.hide();
    },
    cancelar() {
      this.nuevoResponsable = false;
      this.actualizarResponsable = false;
    },
    varificandoSelecion() {
      var imagen_seleccion = document.getElementById("input_file_subir").value;
      if (imagen_seleccion != null) {
        this.existeImagenSeleccionada = true;
      }
    },
    varificandoSelecionSeguimiento() {
      var imagen_seleccion = document.getElementById(
        "input_file_seguimiento",
      ).value;
      if (imagen_seleccion != null) {
        this.existeImagenSeleccionadaSeguimiento = true;
      }
    },
    verificandoSelecionCO2() {
      var imagen_seleccion = document.getElementById("input_file_co2").value;
      if (imagen_seleccion != null) {
        this.existeImagenSeleccionadaCO2 = true;
      }
    },
    verificandoSelecionImpactoAmbiental() {
      var imagen_seleccion = document.getElementById(
        "input_file_impactoAmbiental",
      ).value;
      if (imagen_seleccion != null) {
        this.existeDocumentoSeleccionadoImpacto = true;
      }
    },
    buscarDocumentos(cual_documento, ids) {
      this.imagenes = [];

      axios
        .post("buscar_documentos.php", {
          documento: cual_documento,
          id: this.id_proyecto,
          ids: ids,
        })
        .then((response) => {
          if (cual_documento == "Alta Proyecto") {
            console.log("Alta Proyecto");
            this.imagenes = response.data;
            if (this.imagenes.length > 0) {
              console.log(this.imagenes + "Archivos encontrados.");
              this.random = Math.random();
            } else {
              console.log(this.imagenes + "Sin imagen encontrada.");
            }
          }
          if (cual_documento == "Seguimiento") {
            console.log("Seguimiento");
            this.documentos_seguimiento = response.data;
            if (this.documentos_seguimiento.length > 0) {
              console.log(
                this.documentos_seguimiento + "Archivos encontrados.",
              );
              this.random = Math.random();
            } else {
              console.log(
                this.documentos_seguimiento + "Sin imagen encontrada.",
              );
            }
          }
          if (cual_documento == "Documento CO2") {
            console.log("Documento CO2");
            this.documentos_co2 = response.data;
            if (this.documentos_co2.length > 0) {
              console.log(this.documentos_co2 + "Archivos encontrados.");
              this.random = Math.random();
            } else {
              console.log(this.documentos_co2 + "Sin imagen encontrada.");
            }
          }
          if (cual_documento === "Impacto Ambiental") {
            if (ids) {
              let documentos = {};
              documentos = response.data;
              this.documentos_impactoAmbiental = documentos;
              if (this.documentos_impactoAmbiental.length > 0) {
                console.log(
                  this.documentos_impactoAmbiental + " Archivos encontrados",
                );
                this.random = Math.random();
              } else {
                console.log(
                  this.documentos_impactoAmbiental + "Sin imagen encontrada.",
                );
              }
            }
          }
          if (cual_documento == "Estatus") {
            var objeto = { id: ids, cantidad: response.data.length };
            this.cantidadDocumentos.push(objeto);
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },
    async buscarDocumentosXImpactoAmbiental(cual_documento, ids) {
      this.imagenes = [];
      try {
        // Realizamos la solicitud con Axios
        const response = await axios.post("buscar_documentos.php", {
          documento: cual_documento,
          id: this.id_proyecto,
          ids: ids,
        });

        if (cual_documento === "Impacto Ambiental") {
          if (ids) {
            let documentos = response.data;
            if (documentos.length > 0) {
              console.log("Impacto Ambiental", ids);
              console.log(
                documentos +
                  " Archivos encontrados. AMBIENTAL" +
                  documentos.length,
              );
              this.random = Math.random();
              return documentos.length; // Retorna el número de documentos
            } else {
              console.log(documentos + " Sin imagen encontrada.");
              return 0;
            }
          }
        }
      } catch (error) {
        console.error("Error en la búsqueda de documentos:", error);
      }
    },
    buscarDocumentosEnFinancieros(cual_documento, id) {
      this.imagenes = [];
      axios
        .post("buscar_documentos.php", {
          documento: cual_documento,
          id: id,
        })
        .then((response) => {
          if (cual_documento == "Seguimiento") {
            this.documentos_seguimiento_financiero = response.data;
            if (this.documentos_seguimiento_financiero.length > 0) {
              console.log(
                this.documentos_seguimiento_financiero +
                  "Archivos encontrados.",
              );
              this.random = Math.random();
            } else {
              console.log(
                this.documentos_seguimiento_financiero +
                  "Sin imagen encontrada.",
              );
            }
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },
    uploadFile(cual_documento) {
      this.login = true;
      let formData = new FormData();
      if (cual_documento == "Alta Proyecto") {
        var files = this.$refs.ref_imagen.files;
        var totalfiles = this.$refs.ref_imagen.files.length;
      }

      if (cual_documento == "Seguimiento") {
        var files = this.$refs.ref_seguimiento.files;
        var totalfiles = this.$refs.ref_seguimiento.files.length;
      }

      if (cual_documento == "Documento CO2") {
        var files = this.$refs.ref_co2.files;
        var totalfiles = this.$refs.ref_co2.files.length;
      }

      if (cual_documento == "Impacto Ambiental") {
        //Todos los impactos ambientales
        var files = this.$refs.ref_impAmb.files;
        var totalfiles = this.$refs.ref_impAmb.files.length;
      }

      for (var index = 0; index < totalfiles; index++) {
        formData.append("files[]", files[index]); //arreglo de documentos_seguimiento
      }
      formData.append("id", this.id_proyecto);
      formData.append("id_impactoAmbiental", this.id_impactoAmbiental);
      formData.append("cual_documento", cual_documento);
      axios
        .post("subir_imagen.php", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then((response) => {
          console.log(response.data);
          if (response.data.length > 0) {
            if (cual_documento == "Alta Proyecto") {
              this.imagenes = response.data;
              if (this.imagenes.length > 0) {
                document.getElementById("input_file_subir").value = "";
                this.existeImagenSeleccionada = false;
                this.random = Math.random();
              }
            }
            if (cual_documento == "Seguimiento") {
              if (response.data.length > 0) {
                document.getElementById("input_file_seguimiento").value = "";
                this.existeImagenSeleccionadaSeguimiento = false;
                this.random = Math.random();
                alert("Se agregaron con Éxito");
                this.buscarDocumentos("Seguimiento");
              }
            }
            if (cual_documento == "Documento CO2") {
              if (response.data.length > 0) {
                document.getElementById("input_file_co2").value = "";
                this.existeImagenSeleccionadaCO2 = false;
                this.random = Math.random();
                alert("Se agregaron con Éxito");
                this.buscarDocumentos("Documento CO2");
              }
            }
            if (cual_documento == "Impacto Ambiental") {
              let id_impacto = this.id_impactoAmbiental;
              if (response.data.length > 0) {
                document.getElementById("input_file_impactoAmbiental").value =
                  "";
                this.existeDocumentoSeleccionadoImpacto = false;
                this.random = Math.random();
                this.buscarDocumentos("Impacto Ambiental", id_impacto);
                alert("Se agregaron con Éxito");
                this.impactoAmbiental.map((elemento, index) => {
                  if (elemento.id == id_impacto) {
                    this.impactoAmbiental[index].documentos =
                      this.impactoAmbiental[index].documentos +
                      response.data.length;
                  }
                });
              }
            }
          } else {
            this.login = false;
            alert("Verifique la extension del archivo o Intente nuevamente.");
          }
        })
        .catch((error) => {
          this.login = false;
          console.log(error);
        })
        .finally(() => {
          this.login = false;
          /*setTimeout(() => {
            this.login = false
          }, 3000)*/
        });
    },
    eliminarDocumento(ruta) {
      axios
        .post("eliminar_documento.php", {
          ruta_eliminar: ruta,
        })
        .then((reponse) => {
          console.log(reponse);
          if (reponse.data == "Archivo Eliminado") {
            if (this.cual_documento == "Seguimiento") {
              console.log("elimine a seguimiento");
              this.buscarDocumentos("Seguimiento");
            }
            if (this.cual_documento == "Documento CO2") {
              console.log("se elimino DOCUMENTO CO2");
              this.buscarDocumentos("Documento CO2");
            }
            if (this.cual_documento == "Impacto Ambiental") {
              let id_impacto = this.id_impactoAmbiental;
              this.buscarDocumentos("Impacto Ambiental", id_impacto);
              this.impactoAmbiental.map((elemento, index) => {
                if (elemento.id == id_impacto) {
                  this.impactoAmbiental[index].documentos =
                    this.impactoAmbiental[index].documentos - 1;
                }
              });
            }
            alert("Archivo/Documento Eliminado con Éxito");
          } else if (reponse.data == "No Eliminado") {
            alert("Algo no salio bien no se logro Eliminar.");
          } else {
            alert("Error al eliminar el Documento.");
          }
        })
        .catch((error) => {
          console.log("Error :-(" + error);
        });
    },
    modal_seguimiento() {
      this.myModalSeguimiento = new bootstrap.Modal(
        document.getElementById("modal"),
      );
      this.myModalSeguimiento.show();
      this.cual_documento = "Seguimiento";
      //this.buscarDocumentos('Seguimiento')
    },
    modal_co2() {
      this.myModalCO2 = new bootstrap.Modal(document.getElementById("modal"));
      this.myModalCO2.show();
      this.cual_documento = "Documento CO2";
      //this.buscarDocumentos('Documento CO2')
    },
    modal_estatus(id) {
      this.documentos_seguimiento_financiero = [];
      this.cual_documento = "Seguimiento";
      this.myModalEstatus = new bootstrap.Modal(
        document.getElementById("modal"),
      );
      this.myModalEstatus.show();
      this.buscarDocumentosEnFinancieros("Seguimiento", id); //Financieros
    },
    modal_impactoAmbiental(id, nombre) {
      this.myModalImpacto = new bootstrap.Modal(
        document.getElementById("modalImpactoAmbiental"),
      );
      this.myModalImpacto.show();
      this.cual_documento = "Impacto Ambiental";
      this.id_impactoAmbiental = id;
      this.cual_impacto_nombre = nombre;
      this.buscarDocumentos("Impacto Ambiental", id);
    },
    incrementarMeses() {
      this.cantidadMeses += 1;
    },
    quitarMeses() {
      this.cantidadMeses -= 1;
    },

    cambiandoMes(numeroMes, anio) {
      for (let i = 0; i < this.MesXAnio.length; i++) {
        this.MesXAnio[i] = numeroMes;
        this.AnioXMes[i] = anio;

        numeroMes++;
        if (numeroMes > 12) {
          numeroMes = 1;
          anio++;
        }
      }

      console.log("Meses actualizados:", this.MesXAnio);
    },
    verificarAltaProyecto() {
      //Comprobando fecha
      if (this.fecha_alta == "") {
        this.respondio = false;
        //alert("Coloque una fecha");
        Swal.fire({
          title: "Seleccione Fecha",
          text: "Favor de seleccionar una fecha",
          icon: "warning",
        });
      }
      //nombre del proyecto
      else if (this.nombre_proyecto == "") {
        this.respondio = false;
        Swal.fire({
          title: "Nombre del proyecto",
          text: "Agregue un nombre al proyecto",
          icon: "warning",
        });
      }
      //Planta
      else if (this.selectFuente == "") {
        this.respondio = false;
        Swal.fire({
          title: "Seleccione Fuente",
          text: "Favor de seleccionar una Fuente",
          icon: "warning",
        });
      }
      //Planta
      else if (this.selectPlanta == "") {
        this.respondio = false;
        Swal.fire({
          title: "Seleccione Planta",
          text: "Favor de seleccionar una Planta",
          icon: "warning",
        });
      }
      //Area
      else if (this.selectArea == "") {
        this.respondio = false;
        Swal.fire({
          title: "Seleccione Área",
          text: "Favor de seleccionar una Área",
          icon: "warning",
        });
      }
      //Departamento
      else if (this.selectDepartamento == "") {
        this.respondio = false;
        Swal.fire({
          title: "Seleccione Departamento",
          text: "Seleccione el Departamento",
          icon: "warning",
        });
      }
      //Metodologia
      else if (this.selectMetodologia == "") {
        this.respondio = false;
        Swal.fire({
          title: "Seleccione la Metodología",
          text: "Seleccione la Metodología para continuar",
          icon: "warning",
        });
      }
      //Responsable
      else if (this.selectResponsable == "") {
        this.respondio = false;
        Swal.fire({
          title: "Seleccione un Responsable",
          text: "Seleccione un Responsable para continuar",
          icon: "warning",
        });
      }
      //Misiones
      else if (this.checkMisiones.length <= 0) {
        this.respondio = false;
        Swal.fire({
          title: "Seleccione una misión",
          text: "Seleccione minimo una misión",
          icon: "warning",
        });
      }
      //Pilares
      else if (this.checkPilares.length <= 0) {
        this.respondio = false;
        Swal.fire({
          title: "Seleccione un Pilar",
          text: "para visualizarlos los pilares seleccione una Misión",
          icon: "warning",
        });
      }
      //verificar si existe minimo un directo en Pilar
      /*else if (!this.selectPilar.includes("directo")) { this.respondio = false; alert("Minimo un Pilar tiene que ser 'Directo'") }*/
      //Objetivos
      else if (this.checkObjetivos.length <= 0) {
        this.respondio = false;
        Swal.fire({
          title: "Seleccione un Objetivo",
          text: "Seleccione Objetivo, para visualizarlos, seleccione Misión y Objetivo",
          icon: "warning",
        });
      }
      //verificar si existe minimo un directo en Pilar
      else if (!this.selectObjetivo.includes("directo")) {
        this.respondio = false;
        Swal.fire({
          title: "Objetivo Directo",
          text: "Minimo un Objetivo tiene que ser 'Directo'",
          icon: "warning",
        });
      }
      //Impacto Ambiental
      /*else if (this.checkImpactoAmbiental.length <= 0) { this.respondio = false; alert("Seleccione minimo una Impacto Ambiental") }*/
      //Impacto Ambiental Comprobando tamanio de Impacto seleccionados y tamanio de emisiones seleccionadas
      else if (
        this.selectEmisiones.length > 0 &&
        this.checkImpactoAmbiental.length > 0 &&
        this.checkImpactoAmbiental.filter((elemento) => elemento != "")
          .length !=
          this.selectEmisiones.filter((elemento) => elemento != "").length
      ) {
        this.respondio = false;
        Swal.fire({
          title: "Seleccione un Enlace (Emisión)",
          text: "Seleccione Enlace (Emisión) del Impacto Ambiental selecionado",
          icon: "warning",
        });
      } else if (this.valoresCheck.length <= 0) {
        this.respondio = false;
        Swal.fire({
          title: "Seleccione un Valor Gonher",
          text: "Seleccione minimo un Valor Gonher",
          icon: "warning",
        });
      } else {
        this.respondio = true;
      }
      //Ahorros
      /*else if ((this.tons_co2 == "0" || this.tons_co2 == "" || this.tons_co2 == "0.00") && this.ahorro_duro == "$.00" && this.ahorro_suave == "$.00" && (this.objetivo_estrategico == false || this.objetivo_estrategico == true)) { this.respondio = false; 
        Swal.fire({
          title: "Minimo uno debe ser distinto a 0",
          text: "Verifique los campos",
          icon: "warning"
        });}
      //Si algo no se a contestado
      else {
        this.respondio = true
      }*/

      if (this.respondio === true) {
        this.guardarAltaProyecto("Alta Proyecto");
      }
    },
    getFileName(filePath) {
      return filePath.slice(filePath.lastIndexOf("/") + 1);
    },
    guardarAltaProyecto(insertar_o_actualizar) {
      if (!this.checkObjetivos || this.checkObjetivos.length === 0) {
        this.respondio = false;
        Swal.fire({
          title: "Objetivo Requerido",
          text: "Debe seleccionar al menos un Objetivo Estratégico",
          icon: "warning",
        });
        return;
      }

      let directosSeleccionados = 0;

      for (let i = 0; i < this.checkObjetivos.length; i++) {
        let partes = this.checkObjetivos[i].split("<->");
        let indexObj = parseInt(partes[4]) - 1;

        if (this.selectObjetivo[indexObj] === "directo") {
          directosSeleccionados++;
        }
      }

      if (directosSeleccionados === 0) {
        this.respondio = false;
        Swal.fire({
          title: "Objetivo Directo Requerido",
          text: "Un objetivo debe ser 'Directo'",
          icon: "warning",
        });

        return;
      }

      var fuente = "";
      var siglasFuente = "";
      var fuenteConSiglas = "";
      if (this.selectFuente.length >= 3) {
        const separandoFuente = this.selectFuente.split("<->"); //separando
        fuente = separandoFuente[1];
        siglasFuente = separandoFuente[2];
        fuenteConSiglas = fuente + " (" + siglasFuente + ")";
      }

      var planta = "";
      var siglasPlanta = "";
      if (this.selectPlanta.length >= 3) {
        const separandoPlanta = this.selectPlanta.split("<->"); //separando
        planta = separandoPlanta[1];
        siglasPlanta = separandoPlanta[2];
      }

      var area = "";
      var siglasArea = "";
      if (this.selectArea.length >= 3) {
        const separandoArea = this.selectArea.split("<->"); //separando const
        area = separandoArea[1];
        siglasArea = separandoArea[2];
      }

      var metodologia = "";
      if (this.selectMetodologia.length >= 2) {
        const separandoMetodologia = this.selectMetodologia.split("<->"); //separando
        metodologia = separandoMetodologia[1];
      }

      var departamento = "";
      var siglasDepartamento = "";
      if (this.selectDepartamento.length >= 3) {
        const separandoDepartamento = this.selectDepartamento.split("<->"); //separando
        departamento = separandoDepartamento[1];
        siglasDepartamento = separandoDepartamento[2];
      }

      var responsable_id = "";
      if (this.selectResponsable.length >= 1) {
        const separandoResponsable = this.selectResponsable.split("<->");
        var responsable_id = separandoResponsable[0];
        var responsable_nombre = separandoResponsable[1];
      }

      //Observador
      var arreglo_observador = [];
      for (let i = 0; i < this.checkObservadores.length; i++) {
        var observador = this.checkObservadores[i].split("<->")[1];
        arreglo_observador.push(observador);
      }

      if (arreglo_observador.length <= 0) {
        arreglo_observador.push("");
      }

      var misiones_nombres = [];
      for (let i = 0; i < this.checkMisiones.length; i++) {
        var mision_nom = this.checkMisiones[i].split("<->")[1];
        misiones_nombres.push(mision_nom);
      }

      var pilares_nombres = [];
      var pilarOrden = "";
      var siglasPilaresConcatenado = "";
      for (let i = 0; i < this.checkPilares.length; i++) {
        var pilar_nom = this.checkPilares[i].split("<->")[1];
        var siglas = this.checkPilares[i].split("<->")[2];
        var orden = this.checkPilares[i].split("<->")[3];
        pilares_nombres.push(pilar_nom + " (" + siglas + ")");
        pilarOrden += orden;
        siglasPilaresConcatenado += "-" + siglas;
      }

      var objetivos_nombres = [];
      var objetivoOrden = "";
      var siglasObjetivosConcatenado = "";
      for (var i = 0; i < this.checkObjetivos.length; i++) {
        var nombre_objetivo = this.checkObjetivos[i].split("<->")[1];
        var siglas = this.checkObjetivos[i].split("<->")[3];
        var orden = this.checkObjetivos[i].split("<->")[4];
        objetivos_nombres.push(nombre_objetivo + " (" + siglas + ")");
        objetivoOrden += orden;
        siglasObjetivosConcatenado += "-" + siglas;
      }

      var objetivosDirectosIndirectos = [];
      for (let i = 0; i < this.selectObjetivo.length; i++) {
        if (this.selectObjetivo[i] != "") {
          objetivosDirectosIndirectos.push(this.selectObjetivo[i]);
        }
      }

      var combinadoObjetivo = [];
      if (objetivos_nombres.length == objetivosDirectosIndirectos.length) {
        for (let i = 0; i < objetivos_nombres.length; i++) {
          if (objetivosDirectosIndirectos[i] == "directo") {
            combinadoObjetivo.push(
              objetivos_nombres[i] + "->" + objetivosDirectosIndirectos[i],
            );
          } else {
            combinadoObjetivo.push(objetivos_nombres[i]);
          }
        }
      }

      let diagrama_proceso = [];
      let tipo_impacto = [];
      let conceptos = [];
      let alcances = [];
      let cantidades = [];
      let referencias = [];
      let id_eads_array = [];

      this.emisiones_aspectos_ambientales_proyecto_ead.forEach((imp) => {
        diagrama_proceso.push(imp.diagrama || "");
        tipo_impacto.push(imp.tipo || "");
        conceptos.push(imp.concepto || "Sin Impacto");
        alcances.push(imp.alcance || "");
        cantidades.push(imp.cantidad || 0);
        referencias.push(imp.referencia || "");
        id_eads_array.push(imp.id_eads || null);
      });

      if (alcances.some((a) => a === "") && conceptos[0] !== "Sin Impacto") {
        return Swal.fire(
          "Faltan datos",
          "Seleccione el Alcance para todos los impactos",
          "warinig",
        );
      }

      var valores = [];
      for (let index = 0; index < this.valoresCheck.length; index++) {
        if (this.valoresCheck[index] != "") {
          var valor = this.valoresCheck[index];
          valores.push(valor);
        }
      }
      //Folio proyecto
      var folio =
        siglasPlanta +
        "-" +
        siglasArea +
        "-" +
        siglasDepartamento +
        "-P" +
        siglasPilaresConcatenado +
        "-O" +
        siglasObjetivosConcatenado;
      let presupuestado = "";
      if (this.presupuestado) {
        // lógica si está activado
        console.log("PRESUPUESTADO");
        presupuestado = "Presupuestado";
      }

      axios
        .post("proyectosController.php", {
          id_actualizar: this.id_actualizar,
          accion: insertar_o_actualizar,
          folio: folio,
          fecha_alta: this.fecha_alta,
          nombre_proyecto: this.nombre_proyecto,
          fuente: fuenteConSiglas,
          select_planta: planta,
          select_area: area,
          select_departamento: departamento,
          select_metodologia: metodologia,
          responsable_id: responsable_id,
          observador: arreglo_observador,
          misiones: misiones_nombres,
          pilares: pilares_nombres,
          objetivos: combinadoObjetivo,
          // Impactos Ambientales
          impacto_ambiental: conceptos,
          impacto_ambiental_emisiones: alcances,
          diagrama_proceso: diagrama_proceso,
          tipo: tipo_impacto,
          cantidad: cantidades,
          referencia: referencias,
          id_eads: id_eads_array,
          impactos_completos: this.emisiones_aspectos_ambientales_proyecto_ead,
          valores: valores,
          tons_co2: this.tons_co2,
          ahorro_duro: this.ahorro_duro,
          ahorro_suave: this.ahorro_suave,
          anioXmes: this.AnioXMes,
          mesXAnio: this.MesXAnio,
          valoresMensualCO: this.inputValorMensualCO,
          valoresMensualAD: this.inputValorMensualAD,
          valoresMensualAS: this.inputValorMensualAS,
          //AQUI ENVIA THIS.MESESPRESUPUESTADOS
          mesesPresupuestados: this.mesesPresupuestados,
          idsPlanMesual: this.idsPlanMesual,
          presupuestado: presupuestado,
        })
        .then((response) => {
          console.log("Respuesta del servidor:", response.data);
          if (insertar_o_actualizar == "Alta Proyecto") {
            if (response.data[0][0] == true) {
              if (response.data[0][1] == true) {
                Swal.fire({
                  icon: "success",
                  title: "¡Guardado!",
                  text:
                    "El proyecto '" +
                    this.nombre_proyecto +
                    "' se creó con éxito.",
                  showConfirmButton: false,
                  timer: 2000,
                });

                this.myModal.hide();

                this.consultarProyectos();

                this.ultimo_proyecto_actualizado_o_creado =
                  this.nombre_proyecto;

                setTimeout(() => {
                  this.ultimo_proyecto_actualizado_o_creado = "";
                }, 10000);
              }
            } else {
              Swal.fire("Error", "No se dio de alta el proyecto", error);
            }
          } else if (insertar_o_actualizar == "Actualizar Proyecto") {
            if (response.data[0] == true) {
              Swal.fire({
                icon: "success",
                title: "Actualizado",
                text: "Actualizado con éxito",
                showConfirmButton: false,
                timer: 2000,
              });

              this.consultarProyectos();

              this.myModal.hide();

              this.ultimo_proyecto_actualizado_o_creado = this.nombre_proyecto;

              setTimeout(() => {
                this.ultimo_proyecto_actualizado_o_creado = "";
              }, 10000);

              this.reiniciarVariables();
            } else {
              Swal.fire(
                "Error",
                "La actualización, no se realizo correctamente",
                "error",
              );
            }
          }
        })
        .catch(error => {
          console.log('Error:', error.response?.data);
          console.log('Status:', error.response?.status);
          console.log('Mensaje:', error.message);
        });
    },

    //////////////////////////////////////////////
    proyectoSIoNOpresupuestado() {
      console.log("Hola, ", this.presupuestado);
      if (this.presupuestado) {
        // lógica si está activado
        console.log("PRESUPUESTADO");
        this.colorPresupuestado = true;
        /* this.mesesPresupuestados = this.mesesPresupuestados.map(() => true)

        console.log("presupuestado",this.colorPresupuestado)
        console.log("mesesP",this.mesesPresupuestados) */
      } else {
        // lógica si está desactivado
        console.log("NO PRESUPUESTADO");
        this.colorPresupuestado = false;
        /* this.mesesPresupuestados = this.mesesPresupuestados.map(() => false)
        console.log("presupuestado",this.colorPresupuestado)
        console.log("mesesP", this.mesesPresupuestados) */
      }
    },
    editarCOMes(numero) {
      this.flagEditCOMes = numero;
      this.flagEditAhorroDuroMes = "";
      this.flagEditAhorroSuaveMes = "";
    },
    editarADMes(numero) {
      this.flagEditCOMes = "";
      this.flagEditAhorroDuroMes = numero;
      this.flagEditAhorroSuaveMes = "";
    },
    editarASMes(numero) {
      this.flagEditCOMes = "";
      this.flagEditAhorroDuroMes = "";
      this.flagEditAhorroSuaveMes = numero;
    },
    inicializarArreglosPlanMensual() {
      for (let i = 0; i < 12; i++) {
        this.inputValorMensualCO[i] = "";
        this.inputValorMensualAD[i] = "";
        this.inputValorMensualAS[i] = "";
        this.AnioXMes[i] = this.select_anios_por_mes;
        this.MesXAnio[i] = i + 1; //Asigno del 1 al 12 para los meses
      }
    },
    calculandoMesesDesdeFechaCredaEnProyecto() {
      console.log("FECHA DEL PROYECTO:", this.fechaAltaProyecto);
      let mesProyecto = parseInt(this.fechaAltaProyecto[1]);
      let anioProyecto = parseInt(this.fechaAltaProyecto[2]);
      console.log("Mes: ", mesProyecto);
      console.log("Año: ", anioProyecto);
      let asignadoAnio = [];
      let asignadoMeses = [];
      for (i = 0; i <= 11; i++) {
        if (mesProyecto == 13) {
          mesProyecto = 1;
          anioProyecto++;
        }

        asignadoMeses[i] = mesProyecto;
        asignadoAnio[i] = anioProyecto;
        mesProyecto++;
      }
      this.MesXAnio = asignadoMeses;
      this.AnioXMes = asignadoAnio;
      console.log("meses: ", this.MesXAnio);
      console.log("Año: ", this.AnioXMes);
    },
    verProyecto() {
      if (this.id_proyecto != "") {
        this.proyecto = this.proyectos.find((p) => p.id === this.id_proyecto);
        var fechaDeProyecto = this.proyecto.fecha;
        console.log("fecha", fechaDeProyecto);
        const [dia, mes, anio] = fechaDeProyecto.split("-");
        console.log("Mes:", mes);
        console.log("Año:", anio);
        /* let mes = 0;
        switch (mes) {
          case 1:

            break;
          default:
            break;
        } */

        this.mesProyecto = parseInt(mes);
        this.anioProyecto = parseInt(anio);

        this.mes_select = this.mesProyecto;
        console.log("mesProyecto:", this.mesProyecto);
      }
    },
    /* verMes(){
      console.log("Mes:", this.mes_select)
    },
    verAnio(){
      console.log("año:", this.anio_select)
    }, */
    darFormatoInputValorMensual(index, WhoIsIt) {
      if (WhoIsIt === "CO") {
        /*if(this.inputValorMensualCO[index]!==undefined){
           this.inputValorMensualCO[index]=this.formatMonedaPesos(this.inputValorMensualCO[index])
         }*/
      } else if (WhoIsIt === "AD") {
        if (this.inputValorMensualAD[index] !== "") {
          this.inputValorMensualAD[index] = this.formatMonedaPesos(
            this.inputValorMensualAD[index],
          );
        }
      } else if (WhoIsIt === "AS") {
        if (this.inputValorMensualAS[index] !== "") {
          this.inputValorMensualAS[index] = this.formatMonedaPesos(
            this.inputValorMensualAS[index],
          );
        }
      } else {
        console.log("No se encontro QUIEN");
      }

      this.flagEditCOMes = "";
      this.flagEditAhorroDuroMes = "";
      this.flagEditAhorroSuaveMes = "";
    },
    reiniciarVariables() {
      this.id_actualizar = "";
      this.titulo_nombre_proyecto = "";
      this.titulo_modal = "";
      this.actualizar_proyecto = false;
      this.respondio = true;
      this.hayDatos = false;

      this.fecha_alta = "";
      this.nombre_proyecto = "";
      this.selectFuente = "";
      this.selectPlanta = "";
      this.selectArea = "";
      this.selectDepartamento = "";
      this.selectMetodologia = "";
      this.selectResponsable = "";
      this.checkObservadores = [];

      this.checkMisiones = [];
      this.checkPilares = [];
      this.checkObjetivos = [];
      this.pilares = [];
      this.objetivos = [];
      this.selectPilar = [];
      this.selectObjetivo = [];
      this.idsPilares = [];
      this.idsObjetivos = [];

      this.idsCheckImpacto = [];
      this.checkImpactoAmbiental = [];
      this.selectEmisiones = [];
      this.impactosConDatos = [];
      this.valoresCheck = [];

      this.objetivo_estrategico = false;
      this.presupuestado = false;
      this.colorPresupuestado = false;

      this.imagenes = [];
      this.existeImagenSeleccionada = false;
      let inputFile = document.getElementById("input_file_subir");
      if (inputFile) {
        inputFile.value = "";
      }

      this.idsPlanMesual = [];
      this.inputValorMensualCO = [];
      this.inputValorMensualAD = [];
      this.inputValorMensualAS = [];
      this.mesesPresupuestados = new Array(12).fill(false);
      this.AnioXMes = [];
      this.MesXAnio = [];

      this.nuevoResponsable = false;
      this.actualizarResponsable = false;
      this.nombre = "";
      this.numero_nomina = "";
      this.correo = "";
      this.telefono = "";
      this.emisiones_aspectos_ambientales_proyecto_ead = [
        {
          id: null,
          diagrama: "",
          tipo: "",
          concepto: "",
          alcance: "",
          cantidad: 0,
          um: "",
          co2: 0,
          referencia: "",
        },
      ];
      this.mostrarMenuEAD = false;
      this.filtroBuscarEAD = "";
      this.catalogoProyectosEAD = [];
    },
    verificarSiEsActualizar() {
      if (this.actualizar_proyecto == true) {
        this.nombre_proyecto = "";
        this.reiniciarVariables();
      }
    },
    buscandoUltimoProyectoCreado(nombre) {
      //Buscar y comparar si es igual
      if (this.ultimo_proyecto_actualizado_o_creado == nombre) {
        return true;
      }
    },
    actualizarProyecto(id) {
      axios
        .post("proyectosController.php", {
          accion: "Actualizar Proyecto",
          id: id,
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0] == true) {
            this.consultarProyectos();
          } else {
            alert("La actualización, no se realizo correctamente.");
          }
        })
        .catch((error) => {
          //console.log('Erro :-('+error)
        })
        .finally(() => {});
    },
    obtenerLastNum(folioCompleto) {
      var posicionUltimoNum = folioCompleto.lastIndexOf("#");
      return folioCompleto.slice(posicionUltimoNum);
    },

    folioAnteriorSinNumeral(nombre, index) {
      if (
        index > 0 &&
        this.obtenerPrefijo(nombre) !==
          this.obtenerPrefijo(this.proyectosFiltrados[index - 1].folio)
      ) {
        return true;
      }

      return false;
    },
    colocarCursor(input) {
      var val = document.getElementById("tons_co2").value;
      var val2 = document.getElementById("ahorro_duro").value;
      var val3 = document.getElementById("ahorro_suave").value;
      if (input == "tons_co2") {
        if (val == "$0.00" || val == "$.00") {
          cursorPos = document.getElementById("tons_co2").selectionStart;
          var dom1 = document.getElementById("tons_co2");
          dom1.setSelectionRange(cursorPos - 3, cursorPos - 3);
        }
      } else if (input == "ahorro_duro") {
        if (val2 == "$0.00" || val2 == "$.00") {
          cursorPos = document.getElementById("ahorro_duro").selectionStart;
          var dom2 = document.getElementById("ahorro_duro");
          dom2.setSelectionRange(cursorPos - 3, cursorPos - 3);
        }
      } else if (input == "ahorro_suave") {
        if (val3 == "$0.00" || val3 == "$.00") {
          cursorPos = document.getElementById("ahorro_suave").selectionStart;
          var dom3 = document.getElementById("ahorro_suave");
          dom3.setSelectionRange(cursorPos - 3, cursorPos - 3);
        }
      }
    },
    formatoNumero(queInput, event) {
      //tons
      var cursorPos;
      var valor;
      var input;

      if (queInput == "tons_co2") {
        valor = this[queInput].toString(); // Usa el modelo de datos de Vue.js para acceder al valor
        input = document.getElementById(queInput);
        cursorPos = input.selectionStart;
        console.log("VALOR" + valor);
      }

      if (queInput == "ahorro_duro") {
        valor = document.getElementById("ahorro_duro").value;
        input = document.getElementById("ahorro_duro");
        cursorPos = document.getElementById("ahorro_duro").selectionStart;
      }

      if (queInput == "ahorro_suave") {
        valor = document.getElementById("ahorro_suave").value;
        input = document.getElementById("ahorro_suave");
        cursorPos = document.getElementById("ahorro_suave").selectionStart;
      }

      if (
        event.key === "Backspace" &&
        (valor === null ||
          valor === "" ||
          valor === "0" ||
          valor === 0 ||
          valor === "$" ||
          valor === "$.00")
      ) {
        valor = input.value = "$.00";
      } else if (
        event.key !== "Backspace" &&
        valor !== null &&
        valor !== "" &&
        event.key !== "ArrowUp" &&
        event.key !== "ArrowDown" &&
        event.key !== "ArrowLeft" &&
        event.key !== "ArrowRight"
      ) {
        const options2 = {
          style: "currency",
          currency: "USD",
          minimumFractionDigits: 2,
        };
        const numberFormat2 = new Intl.NumberFormat("en-US", options2);
        // Obtener el valor actual del campo y eliminar caracteres no deseados
        var valorCampo = valor.replace(/[^\d.]/g, "");
        var stringIzquiedaDelPunto = valorCampo.substring(
          0,
          valor.indexOf(".") - 1,
        );
        // Formatear el valor como un número
        let numeroFormateado = parseFloat(valorCampo).toFixed(2);
        // Aplicar el formato de número
        input.value = numberFormat2.format(numeroFormateado);
        // Si la longitud de la parte izquierda del punto es un múltiplo de 3 más 1, restar 1 al cursor
        // Restaurar la posición del cursor
        if (valorCampo.length > 3) {
          if (stringIzquiedaDelPunto.length % 4 === 0) {
            console.log("multiplo");
            input.setSelectionRange(cursorPos + 1, cursorPos + 1);
          } else {
            console.log("no es multiplo de 4");
            input.setSelectionRange(cursorPos, cursorPos);
          }
        } else if (valorCampo.length <= 0) {
          valor = input.value = "$.00";
          input.setSelectionRange(cursorPos, cursorPos);
        } else {
          if (valorCampo === "0" || valorCampo === 0) {
            console.log("es igual a cero");
            valor = input.value = "$.00";
            input.setSelectionRange(cursorPos, cursorPos);
          } else if (valorCampo === "1" || valorCampo === 1) {
            console.log("es igual a uno");
            input.setSelectionRange(cursorPos, cursorPos);
          }
        }
      }
    },
    asignarValor(input) {
      //asigno el formato a las varitnles
      if (input === "tons_co2") {
        this.tons_co2 = document.getElementById("tons_co2").value;
      } else if (input === "ahorro_duro") {
        this.ahorro_duro = document.getElementById("ahorro_duro").value;
      } else if (input === "ahorro_suave") {
        this.ahorro_suave = document.getElementById("ahorro_suave").value;
      }
    },
    obtenerPrefijo(folioCompleto) {
      var posicionUltimoGuion = folioCompleto.lastIndexOf("-");
      return folioCompleto.substring(0, posicionUltimoGuion);
    },
    formatInputPesos(varvue) {
      // Llama a la función formatMoneda y actualiza input_tons_co2 con el valor formateado
      // Llama a la función formatMoneda y actualiza la variable con el valor formateado
      this[varvue] = this.formatMonedaPesos(this[varvue]);
    },
    formatMonedaPesos(value) {
      const options2 = {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
      };
      const numberFormat2 = new Intl.NumberFormat("en-US", options2);
      // Eliminar caracteres no deseados, permitiendo el signo negativo
      var valorCampo = value.replace(/[^\d.-]/g, "");
      if (valorCampo === "") {
        valorCampo = 0;
      }
      // Asegurarse de que el valor tiene formato de número (número flotante)
      let numeroFormateado = parseFloat(valorCampo).toFixed(2);
      // Verificar si el número es negativo, si es así, se conserva el signo negativo
      if (numeroFormateado < 0) {
        numeroFormateado = `-${Math.abs(parseFloat(valorCampo)).toFixed(2)}`;
      }
      // Aplicar el formato de número con el signo negativo, si lo tiene
      return numberFormat2.format(numeroFormateado);
    },
    formatInputSinPesos(varvue) {
      this[varvue] = this.formatMonedaSinPesos(this[varvue]);
    },
    formatInputSinPesosCO(index) {
      if (this.inputValorMensualCO[index] !== "") {
        let valor = this.inputValorMensualCO[index];
        this.inputValorMensualCO[index] = this.formatMonedaSinPesos(valor);
      }
    },
    formatMonedaSinPesos(value) {
      // Si el valor está vacío o indefinido, asignamos '0'
      if (value == "" || value == undefined) {
        value = "0";
      }

      // Si el valor es negativo, lo manejamos adecuadamente
      let esNegativo = value.startsWith("-");
      let valorCampo = value.replace(/[^\d.-]/g, ""); // Permitir solo números, punto y signo negativo

      if (valorCampo === "") {
        valorCampo = "0";
      }

      // Si el número es negativo, mantenemos el signo
      let numeroFormateado = parseFloat(valorCampo).toFixed(2); // Se asegura de que haya 2 decimales

      // Formatear el valor con separadores de miles
      let valorFinal = numeroFormateado.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

      // Devolver el valor con el signo negativo si es necesario
      return esNegativo ? valorFinal : valorFinal;
    },
    formatInputSinPesosImpactoAmbiental(index) {
      //Primer y Nuevo Registro
      this.inputImpactoAmbientalInicial[index] = this.formatMonedaSinPesos(
        this.inputImpactoAmbientalInicial[index],
      );
    },
    formatInputSinPesosImpactoAmbientalPosicion(posicion, index) {
      //Actualizacion
      this.inputImpactoAmbiental[posicion][index] = this.formatMonedaSinPesos(
        this.inputImpactoAmbiental[posicion][index],
      );
    },
    formatoSoloNumeros(value) {
      if (value != undefined) {
        // Limpiar cualquier carácter no numérico, permitiendo el punto decimal y el signo negativo al principio
        var valorCampo = value.replace(/[^0-9.-]/g, "");
        // Convertir a número flotante y asegurarnos de que sea un número válido
        let numeroFormateado = parseFloat(valorCampo);
        // Verificar si el número es válido y devolverlo con 2 decimales
        if (!isNaN(numeroFormateado)) {
          return numeroFormateado.toFixed(2); // Asegurarse de que siempre tenga dos decimales
        } else {
          return "0.00"; // Si el valor no es un número válido, devolver 0.00
        }
      }
      return "0.00"; // En caso de que el valor sea undefined
    },
    formatoNumeroApesos(value) {
      const options2 = {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
      };
      const numberFormat2 = new Intl.NumberFormat("en-US", options2);
      // Obtener el valor actual del campo y eliminar caracteres no deseados
      return numberFormat2.format(value);
    },

    modalCatalogos(
      accion,
      tipo,
      id,
      nombre,
      cantidad,
      siglas,
      unidadMedida,
      misionLigada,
      n_mision,
      id_mision_ligada,
    ) {
      //accion: es CREAR, ACTUALIZAR, ELIMINAR y tipo: es Pilares, Misiones, Objetivos.
      this.id = "";
      this.accion = accion;
      this.tipo = tipo;
      this.nueva = "";
      this.myModal = new bootstrap.Modal(
        document.getElementById("modalCrearCatalogos"),
      );
      this.myModal.show();

      if (accion == "Actualizar") {
        if (tipo == "Impacto Ambiental") {
          this.id = id;
          this.nuevoNombre = nombre;
          this.cantidad = cantidad;
          this.unidadMedida = unidadMedida;
        } else if (tipo == "Estandares") {
          this.id = id;
          this.nuevoNombre = nombre;
          this.cantidad = cantidad;
          this.unidadMedida = unidadMedida;
        } else if (tipo == "Pilar") {
          this.id = id;
          this.nuevoNombre = nombre;
          this.siglas = siglas;
          this.misionLigada = misionLigada;
          this.n_mision = n_mision;
          this.id_mision_ligada = id_mision_ligada;
          console.log(n_mision);
        } else if (tipo == "Objetivo") {
          this.nuevoNombre = nombre;
          this.siglas = siglas;
          this.id = id;
          this.select_pilar = cantidad;
        } else if (tipo == "Mision") {
          this.id = id;
          this.nueva = nombre;
        } else if (tipo == "Fuente") {
          this.nuevoNombre = nombre;
          this.siglas = siglas;
          this.id = id;
        } else {
          alert("No existe ese tipo en actualizars");
        }
      }
    },
    cancelarEvento(e) {
      e.preventDefault();
    },
    asignacion(valor) {
      alert(valor);
      this.fecha_desde = valor;
    },

    /*/////////////////////////////////////////////////////////////////////////////////INSERTAR PLANTA*/
    guardarSeguimiento() {
      console.log();
      console.log(this.input_tons_co2);
      console.log(this.inputImpactoAmbientalInicial);
      console.log(this.input_ahorro_suave);
      console.log(this.input_ahorro_duro);
      if (this.input_tons_co2 !== "") {
        let sumaVacias = 0;
        for (let i = 0; i < this.inputImpactoAmbientalInicial.length; i++) {
          if (!this.inputImpactoAmbientalInicial[i]) {
            sumaVacias++;
          }
        }
        console.log("posiciones vacias", sumaVacias);
        if (sumaVacias > 0) {
          alert("Ningún impacto ambiental tiene que estar vacio, minimo 0");
        } else {
          if (this.input_ahorro_suave !== "") {
            if (this.input_ahorro_duro !== "") {
              axios
                .post("seguimientoAmbientalProyectoController.php", {
                  id_proyecto: this.id_proyecto,
                  mes: this.mes_select,
                  anio: this.anio_select,
                  input_tons_co2: this.input_tons_co2,
                  inputImpactoAmbiental: this.inputImpactoAmbientalInicial,
                  input_ahorro_suave: this.input_ahorro_suave,
                  input_ahorro_duro: this.input_ahorro_duro,
                })
                .then((response) => {
                  console.log(response.data);
                  if (response.data[0][3] == true) {
                    alert("Ya existe esa fecha, favor de cambiarla");
                  } else {
                    if (response.data[0][0] == true) {
                      if (response.data[0][1] == true) {
                        if (response.data[0][2] == true) {
                          this.actualizar = 0;
                          this.actualizatabla = false;
                          this.consultarImpactoAmbieltalXProyectoID();
                          this.consultarSumaProyectos();
                          this.alertaSweet();
                        } else {
                          alert(
                            "Verifique que los campos no esten vacios, valor minimo 0 ",
                          );
                        }
                      } else {
                        alert(
                          "No se realizo correctamente la consulta Relacionada",
                        );
                      }
                    } else {
                      alert(
                        "No se encontró el ID del Proyecto, recargue el sistema, si el problema persiste ponerse en contacto con Excelencia Operativa",
                      );
                    }
                  }
                })
                .catch((error) => {
                  console.log("Erro :-(" + error);
                })
                .finally(() => {});
            } else {
              alert("Ahorro duro minimo 0, no debe estar vacio.");
            }
          } else {
            alert("Ahorro suave minimo 0, no debe estar vacio.");
          }
        }
      } else {
        alert("Debes ingresar el impacto ambiental, minimo 0");
      }
    },
    actualizarSeguimiento(posicion) {
      //console.log("id Proyecto" + this.id_proyecto + "Desde: " + this.fecha_desde + " Hasta: " + this.fecha_hasta + " Toneladas:" + this.input_tons_co2 + "Impacto Ambielta: " + this.inputImpactoAmbiental[(posicion)] + " Ahorro Duro: " + this.input_ahorro_suave + " Ahorra: " + this.input_ahorro_duro);
      console.log("inputs con datos: ", this.inputImpactoAmbiental[posicion]); //cantidad input con datos.
      console.log(
        "cantidad de inputs con resgistros: ",
        this.inputImpactoAmbiental[posicion].length,
      ); //cantidad input con datos.
      console.log("columnas existentes: ", this.columnaImpactoAmbiental); //CantidadColumnas
      console.log(
        "cantidad de columnas: ",
        this.columnaImpactoAmbiental.length,
      ); //CantidadColumnas
      if (
        this.inputImpactoAmbiental[posicion].length !=
        this.columnaImpactoAmbiental.length
      ) {
        return Swal.fire({
          title: "Un campo esta vacío!",
          icon: "info",
          html: "Si no es así, póngase en contacto con excelencia operativa, Enerya",
          draggable: true,
        });
      }

      axios
        .put("seguimientoAmbientalProyectoController.php", {
          id_proyecto: this.id_proyecto,
          mes: this.mes_select,
          anio: this.anio_select,
          input_tons_co2: this.input_tons_co2,
          inputImpactoAmbiental: this.inputImpactoAmbiental[posicion],
          idsInputImpactoAmbiental: this.idsInputImpactoAmbiental[posicion],
          input_ahorro_suave: this.input_ahorro_suave,
          input_ahorro_duro: this.input_ahorro_duro,
        })
        .then((response) => {
          console.log("Respuesta actualizacion", response.data);
          if (response.data[0][1] == true) {
            alert("Ese mes ya existe.");
          } else {
            if (response.data[0][0] == true) {
              this.actualizar = 0;
              this.consultarImpactoAmbieltalXProyectoID();
              this.consultarSumaProyectos();
              this.alertaSweet();
              //this.consultarImpactoAmbieltalXProyectoID()
            } else {
              alert("La actualizacion, no se realizo correctamente.");
            }
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    alertaSweet() {
      Swal.fire({
        icon: "success",
        title: "Se guardo con éxito",
        width: 800,
        html: `
          <b>Nota:</b>
          <div class="text-start" style="font-size:0.7em">
          <br> <b>1.-</b> Subir solo un archivo por mes, según corresponda.<br>
          <br> <b>2.-</b> El responsable de cada proyecto, deberá efectuar una revisión exhaustiva, verificando que los datos de su proyecto son confiables y fidedignos.<br>
          <br> <b>3.-</b> Este archivo deberá contener la información completa, con la información que soporte y justifique el importe y/o el monto del ahorro según corresponda.<br>
          <br> <b>4.-</b> Anexar al archivo las pantallas de la transacción MB51 (Si aplica), en las cuales se puede identificar el MATERIAL-CENTRO-ALMACEN-CLASE DE MOV. Y FECHA DE CONT. P.D.<br>
          <br> <b>5.-</b> La información mencionada en el punto 4, deberá ser exportada a excel.<br>
          </div>
        `,
        customClass: {
          confirmButton: "btn alert-sweet",
        },
        buttonsStyling: false,
      });
    },
    guardarStatus() {
      //console.log(this.seguimiento_status + this.id_proyecto);
      var status = "";
      if (this.seguimiento_status === true) {
        status = "Siguiendo";
      } else {
        status = "Cerrado";
      }

      axios
        .put("proyectosController.php", {
          accion: "Guardar Estatus",
          id_proyecto: this.id_proyecto,
          status: status,
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0] == true) {
            if (status == "Cerrado") {
              alert("El proyecto se ha cerrado.");
            } else if (status == "Siguiendo") {
              alert("Siguiendo proyecto");
            }
            this.consultarProyectos();
          } else {
            alert("La inserción de Status, no se realizo correctamente.");
          }
        })
        .catch((error) => {
          //console.log('Erro :-('+error)
        })
        .finally(() => {});
    },
    mostrandoMes(mes) {
      return this.months[mes - 1]; //mes es 1 -12 y le resto 1 paratomar la poscion del mes
    },
    nuevoLimpiarVariables() {
      this.fecha_desde = "";
      this.fecha_hasta = "";
      this.input_tons_co2 = 0.00;
      this.input_ahorro_duro = "";
      this.input_ahorro_suave = "";
      this.tomarAnioActual();
    },
    asignarDatosActualizar(posicion) {
      this.actualizar = 0;
      this.actualizar = posicion + 1;
      this.mes_select = this.arregloID[posicion].mes;
      this.anio_select = this.arregloID[posicion].anio;
      this.input_tons_co2 = this.arregloID[posicion].tons_co2;
      this.input_ahorro_duro = this.arregloID[posicion].ahorro_duro;
      this.input_ahorro_suave = this.arregloID[posicion].ahorro_suave;
    },
    /*/////////////////////////////////////////////////////////////////////////////////CALENDARIO*/
    modalMotivoRechazo(id_proyecto, mes, nombre_proyecto, correo_proyecto) {
      this.myModal = new bootstrap.Modal(
        document.getElementById("modal-motivo-rechazo"),
      );
      this.myModal.show();
      this.motivo_rechazo = "";
      this.id_proyecto_rechazo = id_proyecto;
      this.mes_rechazo = mes;
      this.nombre_del_proyecto = nombre_proyecto;
      this.correo_proyecto = correo_proyecto;
    },
    guardarRechazo(
      status_rechazo,
      mes,
      id_proyecto,
      anio_rechazo,
      motivo_rechazo,
      nombre,
      correo,
    ) {
      var enviar_a = correo;
      var anio;
      var nombre_proyecto;

      if (status_rechazo == "Rechazada") {
        enviar_a = this.correo_proyecto; //desde la modal
        this.motivo_rechazo = document.getElementById("motivo_rechazo").value;
        var texto = this.motivo_rechazo;
        this.motivo_rechazo = texto.trim(); // Si existen unicamente espacio en blanco los elinará y la cadena será vacia, me ayuda a verificar
        if (this.motivo_rechazo == "") {
          return alert("Digite un texto");
        }
        this.motivo_rechazo = texto.replace(/\s+/g, " ").trim(); // Eliminar espacios en blanco en exceso y despues vuelvo a eliminar los expacio de alado y reacciono
        anio = this.select_anio_calendario;
      } else if (status_rechazo == "Aceptada") {
        if (
          !confirm(
            "Esta seguro que desea aceptar la evidencia del proyecto: " +
              nombre,
          )
        ) {
          return;
        }
        this.nombre_del_proyecto = nombre;
        this.motivo_rechazo = "";
        this.mes_rechazo = mes;
        this.id_proyecto_rechazo = id_proyecto;
        anio = this.select_anio_calendario;
      } else if (status_rechazo == "Corregida") {
        if (
          !confirm(
            "¿Ya corrigió su evidencia del mes (" +
              mes +
              ") y año (" +
              anio_rechazo +
              ")?",
          )
        ) {
          return;
        }
        this.motivo_rechazo = "";
        this.mes_rechazo = mes;
        this.id_proyecto_rechazo = this.id_proyecto;
        var id_proyecto_seleccionado = this.id_proyecto;
        var proyectoEncontrado = this.proyectos.find(function (proyecto) {
          return proyecto.id === id_proyecto_seleccionado;
        });
        this.nombre_del_proyecto = proyectoEncontrado.nombre_proyecto;
        anio = anio_rechazo;
        this.motivo_rechazo = motivo_rechazo;
      }

      console.log(
        "id_proyecto: " +
          this.id_proyecto_rechazo +
          "mes: " +
          this.mes_rechazo +
          "status_rechazo: " +
          status_rechazo +
          "Año calendario: " +
          anio,
      );
      axios
        .put("proyectosController.php", {
          accion: "Guardar Rechazo",
          id_proyecto: this.id_proyecto_rechazo,
          status_rechazo: status_rechazo,
          motivo: this.motivo_rechazo,
          mes: this.mes_rechazo,
          anio: anio,
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0] == true) {
            if (this.myModal) {
              this.myModal.hide();
            }

            alert("Respuesta guardada con éxito");
            if (status_rechazo == "Corregida") {
              this.consultarImpactoAmbieltalXProyectoID();
            } else {
              this.consultarCalendarioProyectos();
              this.consultarImpactoAmbieltalXProyectoID();
            }
            this.enviarCorreoRechazo(anio, status_rechazo, enviar_a);
          } else {
            alert("La inserción de Rechazo, no se realizó correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
   enviarCorreoRechazo(anio, status_rechazo, enviar_a) {
    axios
      .post("enviarCorreoRechazo.php", {
        correo: enviar_a,
        nombre_proyecto: this.nombre_del_proyecto,
        status: status_rechazo,
        motivo: this.motivo_rechazo,
        mes: this.mes_rechazo,
        anio: anio,
      })
      .then((response) => {

        console.log("RESPUESTA COMPLETA PHP:", response.data);

        if (response.data.success === true) {

          console.log("SMTP ACEPTÓ EL CORREO");
          console.log("Destinatario:", response.data.destinatario);
          console.log("Mensaje:", response.data.mensaje);

        } else {

          console.error("NO SE PUDO ENVIAR EL CORREO");
          console.error("Error:", response.data.error);

        }

      })
      .catch((error) => {

        console.error("ERROR EN AXIOS");

        if (error.response) {
          console.error("Código HTTP:", error.response.status);
          console.error("Respuesta PHP:", error.response.data);
        } else {
          console.error("Detalle:", error.message);
        }

      })
      .finally(() => {
        console.log("Proceso de envío finalizado");
      });
  },
    consultarSeguimientos() {
      this.sumarSoloUnaVez = 0;
      axios
        .get("seguimientoAmbientalProyectoController.php", {
          params: {
            anio: this.select_anio_generando_valor,
          },
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0][1] == true) {
            if (response.data[0][2] == true) {
              if (response.data[0][0].length > 0) {
                console.log("Seguimientos");
                this.todosSeguimientos = response.data[0][0];
                console.log(this.todosSeguimientos);
                this.sumasGenerandoValor = response.data[0][4];

                //******************************** */
                if (this.sumasGenerandoValor) {
                  var sumaValorExcelecia = 0;
                  var sumaSustentableExcelecia = 0;

                  var sumaValorCliente = 0;
                  var sumaSustentableCliente = 0;

                  var sumaValorCapitalHumano = 0;
                  var sumaSustentableCapitalHumano = 0;

                  var sumaValorInvestigacionDesarrollo = 0;
                  var sumaSustentableInvestigacionDesarrollo = 0;

                  var sumaGeneralV = 0;
                  var sumaGeneralS = 0;
                  // Recorro cada propiedad en this.sumasGenerandoValor
                  for (const key in this.sumasGenerandoValor) {
                    if (this.sumasGenerandoValor.hasOwnProperty(key)) {
                      //verifico que exista
                      const elemento = this.sumasGenerandoValor[key];
                      /* // Imprimo las propiedades del objeto
                     console.log("Nombre:", key);
                    console.log("Valor:", elemento.valor);
                    console.log("Sustentable:", elemento.sustentable);
                    console.log("Pilar:", elemento.pilar);
                    console.log("-------------------------");*/

                      if (elemento.pilar.includes("Cliente")) {
                        sumaValorCliente += parseFloat(
                          elemento.valor.replace(/[^\d.-]/g, ""),
                        );
                        sumaSustentableCliente += parseFloat(
                          elemento.sustentable.replace(/[^\d.-]/g, ""),
                        );
                      }
                      if (elemento.pilar.includes("Capital Humano")) {
                        sumaValorCapitalHumano += parseFloat(
                          elemento.valor.replace(/[^\d.-]/g, ""),
                        );
                        sumaSustentableCapitalHumano += parseFloat(
                          elemento.sustentable.replace(/[^\d.-]/g, ""),
                        );
                      }
                      if (elemento.pilar.includes("Excelencia Operativa")) {
                        sumaValorExcelecia += parseFloat(
                          elemento.valor.replace(/[^\d.-]/g, ""),
                        );
                        sumaSustentableExcelecia += parseFloat(
                          elemento.sustentable.replace(/[^\d.-]/g, ""),
                        );
                      }
                      if (
                        elemento.pilar.includes("Investigación y Desarrollo")
                      ) {
                        sumaValorInvestigacionDesarrollo += parseFloat(
                          elemento.valor.replace(/[^\d.-]/g, ""),
                        );
                        sumaSustentableInvestigacionDesarrollo += parseFloat(
                          elemento.sustentable.replace(/[^\d.-]/g, ""),
                        );
                      }
                    }
                  }

                  this.sumaClienteValor =
                    "$" +
                    parseFloat(sumaValorCliente).toLocaleString("es-MX", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    });
                  this.sumaClienteSustentable = parseFloat(
                    sumaSustentableCliente,
                  ).toLocaleString("es-MX", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  });

                  this.sumaCapitalHumanoValor =
                    "$" +
                    parseFloat(sumaValorCapitalHumano).toLocaleString("es-MX", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    });
                  this.sumaCapitalHumanoSustentable = parseFloat(
                    sumaSustentableCapitalHumano,
                  ).toLocaleString("es-MX", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  });

                  this.sumaExcelenciaValor =
                    "$" +
                    parseFloat(sumaValorExcelecia).toLocaleString("es-MX", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    });
                  this.sumaExcelenciaSustentable = parseFloat(
                    sumaSustentableExcelecia,
                  ).toLocaleString("es-MX", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  });

                  this.sumaInvestigacionDesarrolloValor =
                    "$" +
                    parseFloat(sumaValorInvestigacionDesarrollo).toLocaleString(
                      "es-MX",
                      { minimumFractionDigits: 2, maximumFractionDigits: 2 },
                    );
                  this.sumaInvestigacionDesarrolloSustentable = parseFloat(
                    sumaSustentableInvestigacionDesarrollo,
                  ).toLocaleString("es-MX", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  });

                  sumaGeneralV =
                    sumaValorCliente +
                    sumaValorCapitalHumano +
                    sumaValorExcelecia +
                    sumaValorInvestigacionDesarrollo;
                  sumaGeneralS =
                    sumaSustentableCliente +
                    sumaSustentableCapitalHumano +
                    sumaSustentableExcelecia +
                    sumaSustentableInvestigacionDesarrollo;

                  this.sumaGeneralValor =
                    "$" +
                    parseFloat(sumaGeneralV).toLocaleString("es-MX", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    });
                  this.sumaGeneralSustentable = parseFloat(
                    sumaGeneralS,
                  ).toLocaleString("es-MX", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  });
                } else {
                  console.log(
                    "this.sumasGenerandoValor no está definido o es nulo.",
                  );
                }

                /****************************/
              } else {
                this.todosSeguimientos = [];
              }
            } else {
              console.log(
                "consulta proyectos en consultarSeguimiento, no se realizo correctamente",
              );
            }
          } else {
            console.log("La consulta de pilares, no se realizo correctamente.");
          }
        })
        .catch((error) => {
          console.log("Erro :-(" + error);
        })
        .finally(() => {});
    },
    buscarCoincidencias(objetivo_con_siglas) {
      //console.log("El resultado que llego"+valor1)
      for (let key in this.sumasGenerandoValor) {
        if (key === objetivo_con_siglas) {
          return true;
        }
      }
      return false;
    },
    valoresProyectos(grafica) {
      axios
        .get("proyectosController.php", {
          params: {
            accion: "sumar valores",
          },
        })
        .then((response) => {
          console.log("Suma de Valores Gonher", response.data);
          if (response.data[0][1]) {
            this.sumaValoresGonher = response.data[0][0];
            if (grafica == "grafica") {
              this.tablaGraficas(); //llamo la grafica solo si es la ventana Valores Gonher, esto para llenar primero sumaValoresGonher y despues crear la tabla.
            }
          } else {
            console.log("Existe un problema con la consulta sumaValoresGonher");
          }
        })
        .catch((error) => {
          console.log("Error en valoresProyectos " + error);
        });
    },
    validarProyecto(id_proyecto, mes, validacion, ahorro_duro_validado) {
      var dato;
      if (validacion === "Validado") {
        dato = "";
      } else {
        dato = "Validado";
      }
      axios
        .put("validacionFinancieraController.php", {
          id: id_proyecto,
          anio: this.select_anio_calendario,
          mes: mes,
          validacion: dato,
          ahorro_duro: ahorro_duro_validado,
        })
        .then((response) => {
          console.log(response.data);
          this.consultarCalendarioProyectos();
        })
        .catch((error) => {
          console.log("Error en axios.");
        })
        .finally(() => {});
      console.log(
        "ID:" +
          id_proyecto +
          "Anio:" +
          this.select_anio_calendario +
          "Mes:" +
          mes,
      );
    },
    consultarValidacion() {
      axios
        .get("validacionFinancieraController.php", {
          params: {
            anio: this.select_anio_calendario,
          },
        })
        .then((response) => {
          console.log("validacion");
          console.log(response.data);
          if (response.data[0][1] == true) {
            var datosValidacion = [];
            datosValidacion.push(response.data[0][0]);
            this.datosFinancieros = response.data[0][0];
            var suma = 0;
            if (datosValidacion.length > 0) {
              for (let i = 1; i <= 12; i++) {
                const nombreIndex = i.toString(); // Convertir el número a cadena para acceder a la propiedad
                if (datosValidacion[0][nombreIndex]) {
                  this.checkValidar[i - 1] =
                    datosValidacion[0][nombreIndex].validado;
                  this.inputTotalReal[i - 1] =
                    datosValidacion[0][nombreIndex].real_duro;
                  suma += parseFloat(
                    this.formatoSoloNumeros(
                      datosValidacion[0][nombreIndex].real_duro,
                    ),
                  );
                } else {
                  // Puedes asignar un valor predeterminado o manejar el caso de que la propiedad no exista
                  this.checkValidar[i - 1] = null;
                  this.inputTotalReal[i - 1] = "$0.00";
                }
              }
            } else {
              this.checkValidar = [];
            }
            this.SumNumReales = suma;
            this.sumaReales = this.formatoNumeroApesos(suma);
          } else {
            alert("Error en la consulta");
          }
        })
        .catch((error) => {
          console.log("Fallo el metodo consultarValidacion" + error);
        });
    },
    guardarValidacionFinanciera(mes) {
      //guardar y actualizar
      id = "";
      if (this.datosFinancieros[mes.toString()] !== undefined) {
        id = this.datosFinancieros[mes.toString()].id;
      }
      var suave =
        this.calendarioSumaXMesAnio.sumas_ahorro_suave[mes.toString()];
      var duro = this.calendarioSumaXMesAnio.sumas_ahorro_duro[mes.toString()];
      var real_duro = this.inputTotalReal[mes - 1];
      var validar = this.checkValidar[mes - 1];
      axios
        .post("validacionFinancieraController.php", {
          mes: mes,
          anio: this.select_anio_calendario,
          suave: suave,
          duro: duro,
          real_duro: real_duro,
          validar: validar,
          id: id,
        })
        .then((response) => {
          console.log(response.data);
          if (response.data[0] == true) {
            if (validar == true) {
              alert("Validación guardada con éxito.");
            } else {
              alert("Validación desactivada con éxito.");
            }
            this.consultarValidacion();
          } else {
            alert("La insercion no se realizo con éxito");
          }
        })
        .catch((error) => {
          console.log("Error en guardarValidacionFinanciera" + error);
        })
        .finally(() => {});
    },
    buscarEstatusSeguimiento(id_proyecto) {
      console.log("ID: " + id_proyecto);
    },
    darFormatoInputValorReal(mes_o_index) {
      this.inputTotalReal[mes_o_index - 1] = this.formatMonedaPesos(
        this.inputTotalReal[mes_o_index - 1],
      );
    },

    consultarPlan() {
      if (this.select_anio_calendario < 2025) {
        // es para que no se me resitie la actualizar despues del 2025 en planeado
        this.meta = 0;
      }
      axios
        .get("planController.php", {
          params: {
            anio: this.select_anio_calendario,
            planta: this.select_planta_calendario,
          },
        })
        .then((response) => {
          console.log("Consulta Plan", response.data);
          if (response.data[0][1] == true) {
            this.valoresPlan = response.data[0][0]; //lo utilizo para extrar datos.
            var valores = [];
            valores.push(response.data[0][0]);

            if (valores.length > 0) {
              var suma = 0;
              var sumaP = 0;
              for (let index = 1; index <= 12; index++) {
                if (valores[0][index]) {
                  suma += parseFloat(
                    valores[0][index].plan.replace(/[$,]/g, ""),
                  );

                  this.inputValorPlan[index - 1] = valores[0][index].plan;
                } else {
                  this.inputValorPlan[index - 1] = "$0.00";
                }
                this.sumaPres =
                  "$" +
                  parseFloat(suma).toLocaleString("es-MX", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  });
              }
              //console.log('el total de los valores es:',this.sumaPres);
              console.log("Presentado modalidad >=2025", this.inputValorPlan);

              //console.log("META",this.meta)
              if (this.select_anio_calendario < 2025) {
                this.meta = suma;
                this.sumaPlan =
                  "$" +
                  parseFloat(suma).toLocaleString("es-MX", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  });
              } else {
                this.metaPres = suma;
                //   console.log('meta es:',this.metaPres)
              }
              //1904371
            }
          } else {
            alert("Error en la consulta consultarPlan");
          }
        })
        .catch((error) => {
          console.log("Fallo el metodo consultarValidacion" + error);
        });
    },

    consultarPlanNuevoModalidad() {
      this.inputProyectosMes = [];
      axios
        .get("planMensualController.php", {
          params: {
            accion: "consultar x Anio",
            anio: this.select_anio_calendario,
            planta: this.select_planta_calendario,
          },
        })
        .then((response) => {
          console.log("Plan nueva modalidad", response.data);
          let valores = [];
          let nuevoArreglo = [];

          for (let i = 0; i < 12; i++) {
            //inicializando
            this.inputProyectosMes[i] = "$0.00";
          }

          valores = response.data[0];
          const result = valores.reduce((acc, item) => {
            const mes = item.mes;
            const ahorroD = parseFloat(item.ahorro_d.replace(/[$,]/g, "")) || 0;
            if (!acc[mes]) {
              // si no exist el mes lo creo e inicializo
              acc[mes] = 0;
            }
            acc[mes] += ahorroD; //voy sumando los del mismo mes
            return acc;
          }, {});

          //tomo el ID de cada proyecto.
          let arregloSoloIDs = this.proyectosXanioCalendario.map(
            (items) => items.id,
          );
          console.log(arregloSoloIDs);

          //ESTOS AHORROS SE AGREGAN CUANDO SE CREA EL PROYECTO y aqui consulto cada ahorro por ID de proyecto y sus meses
          let arregloIDconPosiciones = [];
          let arregloIDconPosicionesCO2 = [];
          for (let index = 0; index < arregloSoloIDs.length; index++) {
            // Inicializa un nuevo arreglo para cada id_proyecto
            let ahorroProyectoMes = Array(12).fill(null); // Suponiendo que hay 12 meses
            let CO2ProyectoMes = Array(12).fill(null); // Suponiendo que hay 12 meses
            // Busca el objeto que coincida con el id_proyecto
            const items = response.data[0].filter(
              (intems) => intems.id_proyecto === arregloSoloIDs[index],
            );
            // Si se encuentra el objeto, extrae el ahorro_d

            // Recorre los elementos encontrados y asigna el ahorro_d a la posición correspondiente
            items.forEach((item) => {
              const mes = item.mes; // (0-11)
              ahorroProyectoMes[mes - 1] = item.ahorro_d; // Asigna el valor de ahorro_d a la posición correspondiente
              CO2ProyectoMes[mes - 1] = item.ahorro_co; // Asigna el valor de CO2 a la posición correspondiente
            });
            // Si no hay ahorros, ya está inicializado con null
            arregloIDconPosicionesCO2.push({
              //Ahorro CO2
              id: arregloSoloIDs[index],
              ahorro_co2_proyecto_mes: CO2ProyectoMes,
            });
            // Agrega el resultado al arreglo
            arregloIDconPosiciones.push({
              //Ahorro Duro
              id: arregloSoloIDs[index],
              ahorro_proyecto_mes: ahorroProyectoMes,
            });
          }
          console.log(
            "IDs con ahorro CO2 por proyecto por mes Proyectado:",
            arregloIDconPosicionesCO2,
          );
          console.log(
            "IDs con ahorro Duro por proyecto por mes:",
            arregloIDconPosiciones,
          );

          this.ahorro_co2_mes_por_proyecto = arregloIDconPosicionesCO2;
          this.plan_mes_mes_por_proyecto = arregloIDconPosiciones;

          /* 
      // Inicializa un arreglo de suma con 12 posiciones
        const sumaPorMes = Array(12).fill(0);
        // Recorre cada objeto en el arreglo
          arregloIDconPosicionesCO2.forEach(proyecto => {
            proyecto.ahorro_co2_proyecto_mes.forEach((valor, index) => {
              // Verifica que el valor no esté vacío o sea nulo
              if (valor) {
                // Suma el valor convertido a número a la posición correspondiente
                sumaPorMes[index] += parseFloat(valor);
              }
            });
        });
    // Limita los valores a 2 decimales
    console.log("ahorro CO2 por mes:", sumaPorMes);
    const sumaPorMesConDosDecimales = sumaPorMes.map(valor => parseFloat(valor.toFixed(2)));*/
          // Imprime el resultado
          // console.log("Suma de ahorro CO2 por mes:", sumaPorMesConDosDecimales);

          nuevoArreglo = Object.values(result); //objeto arreglo plan 2025
          //console.log("Planeado 2025", nuevoArreglo)
          var suma = 0;
          for (let f = 0; f < nuevoArreglo.length; f++) {
            suma += parseFloat(nuevoArreglo[f]);
            this.inputProyectosMes[f] =
              "$" +
              parseFloat(nuevoArreglo[f]).toLocaleString("es-MX", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              });
          }

          if (this.select_anio_calendario >= 2025) {
            this.meta = suma;
            this.sumaPlan =
              "$" +
              parseFloat(suma).toLocaleString("es-MX", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              });
          }
        })
        .catch((error) => {
          console.log("Error :-(", error);
        });
    },
    mesAmesProyectoCO2(id_nesecito, posicion) {
      const proyecto = this.ahorro_co2_mes_por_proyecto.find(
        (item) => item.id === id_nesecito,
      );
      // Verificar si se encontró el proyecto
      if (proyecto) {
        const valor = proyecto.ahorro_co2_proyecto_mes[posicion - 1]; // Accede al valor en la posición especificad
        // Verificar si el valor existe y no es una cadena vacía
        if (valor) {
          return "CO2 mes: " + valor; // Retorna el valor en la posición especificada
        } else {
          return "Sin CO2"; // Retorna "No hay nada" si el valor es undefined, null o una cadena vacía
        }
      } else {
        return ""; // Retorna "No hay nada" si no se encuentra el proyecto
      }
    },
    mesAmesProyecto(id_nesecito, posicion) {
      const proyecto = this.plan_mes_mes_por_proyecto.find(
        (item) => item.id === id_nesecito,
      );
      // Verificar si se encontró el proyecto
      if (proyecto) {
        const valor = proyecto.ahorro_proyecto_mes[posicion - 1]; // Accede al valor en la posición especificad
        // Verificar si el valor existe y no es una cadena vacía
        if (valor) {
          return "Plan mes: " + valor; // Retorna el valor en la posición especificada
        } else {
          return "Sin plan"; // Retorna "No hay nada" si el valor es undefined, null o una cadena vacía
        }
      } else {
        return ""; // Retorna "No hay nada" si no se encuentra el proyecto
      }
    },

    guardarPlanMes(mes) {
      var valor = this.inputValorPlan[mes - 1];
      var id = "";
      if (this.valoresPlan[mes]) {
        id = this.valoresPlan[mes].id;
      }
      axios
        .post("planController.php", {
          mes: mes,
          anio: this.select_anio_calendario,
          valor: valor,
          id: id,
        })
        .then((response) => {
          if (response.data[0] == true) {
            this.plan_actualizar = "";
            alert("Plan guardado con éxito.");
            this.consultarPlan();
          } else {
            alert("La del plan no se realizo.");
          }
        })
        .catch((error) => {
          console.log("Error en guardarPlanMes" + error);
        })
        .finally(() => {});
    },

    editarPlanMes(mes) {
      this.plan_actualizar = mes;
    },
    darFormatoInputValorPlan(index) {
      this.inputValorPlan[index] = this.formatMonedaPesos(
        this.inputValorPlan[index],
      );
    },
    calcularPorcentaje() {
      if (this.select_anio_calendario >= 2025) {
        return this.metaPres === 0 || this.globalAhorroDuroAnualNumerico === 0
          ? 0
          : parseFloat(
              (this.globalAhorroDuroAnualNumerico / this.metaPres) * 100,
            ).toFixed(2);
      } else {
        return this.meta === 0 || this.globalAhorroDuroAnualNumerico === 0
          ? 0
          : parseFloat(
              (this.globalAhorroDuroAnualNumerico / this.meta) * 100,
            ).toFixed(2);
      }
    },
    calcularPorcentajeSumaPersonalizada() {
      if (this.select_anio_calendario >= 2025) {
        // console.log('meta:',this.metaPres,'se lleva:',this.selleva)
        //  console.log('pres:',parseFloat((this.selleva/this.metaPres)*100).toFixed(2))
        return this.metaPres === 0 || this.totalSumaPersonalizada === 0
          ? 0
          : parseFloat(
              (this.totalSumaPersonalizada / this.metaPres) * 100,
            ).toFixed(2);
      } else {
        return this.meta === 0 || this.totalSumaPersonalizada === 0
          ? 0
          : parseFloat((this.totalSumaPersonalizada / this.meta) * 100).toFixed(
              2,
            );
      }
    },

    calcularPorcentajeRealAnual() {
      return this.meta === 0 || this.SumNumReales === 0
        ? 0
        : parseFloat((this.SumNumReales / this.meta) * 100).toFixed(2);
    },
    calcularPorcentajePersonalizadaPresupuestada() {
      return this.meta === 0 || this.SumNumReales === 0
        ? 0
        : parseFloat((this.SumNumReales / this.meta) * 100).toFixed(2);
    },
    calcularPorcentajeMensualTeorico(mes) {
      if (
        this.calendarioSumaXMesAnio.sumas_ahorro_duro &&
        this.calendarioSumaXMesAnio.sumas_ahorro_duro[mes.toString()] &&
        this.inputValorPlan[mes - 1]
      ) {
        if (this.select_anio_calendario >= 2025) {
          var plan = this.formatoSoloNumeros(this.inputProyectosMes[mes - 1]);
        } else {
          var plan = this.formatoSoloNumeros(this.inputValorPlan[mes - 1]);
        }

        if (plan != 0) {
          var ahorro_duro = this.formatoSoloNumeros(
            this.calendarioSumaXMesAnio.sumas_ahorro_duro[mes.toString()],
          );
          return ((ahorro_duro / plan) * 100).toFixed(2);
        }
      }
      return 0;
    },
    calcularPorcentajeMensualReal(mes) {
      if (
        typeof this.inputTotalReal !== "undefined" &&
        typeof this.inputValorPlan !== "undefined" &&
        this.inputTotalReal[mes - 1] &&
        this.inputValorPlan[mes - 1]
      ) {
        var real = this.inputTotalReal[mes - 1];
        var plan = this.inputValorPlan[mes - 1];
        real = this.formatoSoloNumeros(this.inputTotalReal[mes - 1]);
        plan = this.formatoSoloNumeros(this.inputValorPlan[mes - 1]); ////AQUI ESTOY
        // return  "real: "+ real + "plan:" +plan;
        if (real != 0) {
          return ((real / plan) * 100).toFixed(2); ////AQUI ESTOY
        }
      }
      return 0;
    },
    tablaGraficas() {
      const ctx = document.getElementById("myChart");
      if (!ctx) {
        console.error("No se pudo obtener la referencia al elemento canvas.");
        return;
      }

      const data = {
        labels: [
          "Excelencia (" + this.sumaValoresGonher.Calidad + ")",
          "Colaboración (" + this.sumaValoresGonher.Trabajo + ")",
          "Compromiso  (" + this.sumaValoresGonher.Compromiso + ")",
          "Servicio  (" + this.sumaValoresGonher.Servicio + ")",
          "Desarrollo (" + this.sumaValoresGonher.Desarrollo + ")",
          "Integridad (" + this.sumaValoresGonher.Integridad + ")",
          "Innovación (" + this.sumaValoresGonher.Innovacion + ")",
          /*'Calidad - Productividad ('+this.sumaValoresGonher.Calidad+')',
          'Trabajo en Equipo ('+this.sumaValoresGonher.Trabajo+')',
          'Compromiso  ('+this.sumaValoresGonher.Compromiso+')',
          'Servicio y Orientación al Cliente  ('+this.sumaValoresGonher.Servicio+')',
          'Desarrollo de Nuestra Gente ('+this.sumaValoresGonher.Desarrollo+')',
          'Integridad ('+this.sumaValoresGonher.Integridad+')',
          'Innovación ('+this.sumaValoresGonher.Innovacion+')',*/
        ],
        datasets: [
          {
            label: "Valores Gonher",
            data: [
              this.sumaValoresGonher.Calidad,
              this.sumaValoresGonher.Trabajo,
              this.sumaValoresGonher.Compromiso,
              this.sumaValoresGonher.Servicio,
              this.sumaValoresGonher.Desarrollo,
              this.sumaValoresGonher.Integridad,
              this.sumaValoresGonher.Innovacion,
            ],
            fill: true,
            backgroundColor: "rgba( 24, 144, 16, 0.2)",
            borderColor: "rgb(24, 144, 16)",
            pointBackgroundColor: [
              "#e43333",
              "#daa523",
              "#469c99",
              "#7fb55a",
              "#ebca74",
              "#99183f",
              "#65293b",
            ],
            pointBorderColor: "#102590",
            pointHoverBackgroundColor: "#f102590",
            pointHoverBorderColor: "rgb(255, 99, 132)",
            borderWidth: 1,
          },
        ],
      };

      new Chart(ctx, {
        type: "radar",
        data: data,
        options: {
          plugins: {
            legend: {
              display: false,
            },
          },
          scales: {
            r: {
              min: 0, // Establecer el valor mínimo en el eje radial a 0
              pointLabels: {
                fontSize: 14,
                font: {
                  size: 14,
                },
                color: [
                  "#e43333",
                  "#daa523",
                  "#469c99",
                  "#7fb55a",
                  "#ebca74",
                  "#99183f",
                  "#65293b",
                ],
              },
            },
          },
        },
      });
    },
  },
};

const altaProyectos = Vue.createApp(AltaProyectos);

altaProyectos.mount("#alta-proyectos");
