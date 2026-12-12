'use strict';

const { createApp } = require('./app');

const port = Number.parseInt(process.env.PORT, 10) || 3000;
createApp().listen(port, () => {
  console.log(`gitv-demo-npm listening on ${port}`);
});
