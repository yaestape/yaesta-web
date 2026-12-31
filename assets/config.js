/* Configuración de pagos de YaEstá. Se completa al activar la pasarela (RUC + contrato).
   NUNCA poner aquí llaves secretas (sk_...). Solo la llave pública (pk_...). */
window.YAESTA_CONFIG={
  pasarela:{
    activa:false,            // true cuando Culqi esté contratado y probado
    proveedor:'culqi',
    publicKey:'',            // pk_test_... en integración, pk_live_... en producción
    checkoutScript:'',       // URL del script de Culqi Checkout indicada en su documentación
    apiBase:''               // URL de tu backend, p. ej. https://pagos.yaesta.pe
  },
  comprobantes:{activo:false}
};
