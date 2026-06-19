// Variable de configuracion de la aplicacion.
// Aqui se configura la URL de Ngrok para consumir el webservice Express.
export const AppSettings = {
  // Cambia a true para consumir el API a traves del tunel publico de Ngrok.
  useNgrok: false,

  // URL publica que entrega Ngrok al exponer el backend (ej: ngrok http 3000).
  // Reemplaza este valor por la URL que te asigne Ngrok.
  ngrokUrl: 'https://tu-subdominio.ngrok-free.app',

  // URL local del webservice Express (cuando no se usa Ngrok).
  localApiUrl: 'http://localhost:3000'
};

// Devuelve la URL base del API segun la configuracion actual.
export function getApiBaseUrl(): string {
  return AppSettings.useNgrok ? AppSettings.ngrokUrl : AppSettings.localApiUrl;
}
