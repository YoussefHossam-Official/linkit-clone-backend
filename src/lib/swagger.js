import YAML from 'yaml';

export const getSwaggerDoc = async () => {
  const doc = {
    openapi: '3.0.3',
    info: {
      title: 'LinkIt Clone API',
      version: '1.0.0'
    },
    servers: [{ url: '/api/v1' }],
    paths: {}
  };
  return doc;
};
