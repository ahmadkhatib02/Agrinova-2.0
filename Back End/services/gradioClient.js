const { Client } = require("@gradio/client");

const gradioClientPromise = Client.connect("CZerion/crop_health_monitor");

module.exports = gradioClientPromise;
