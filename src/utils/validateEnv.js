const requiredEnvVariables = ['API_URL', 'LOG_LEVEL'];

function validateEnv() {
  requiredEnvVariables.forEach((variable) => {
    if (!process.env[variable]) {
      throw new Error(`Missing required environment variable: ${variable}`);
    }
  });
}

validateEnv();
