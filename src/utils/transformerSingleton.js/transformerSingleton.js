// Provides a singleton pipeline instance so model loads only once.
// Use @huggingface/transformers' pipeline API.
// You can set device: 'webgpu' or dtype: 'q4' to reduce download size.

import { pipeline } from '@huggingface/transformers'

let _instancePromise = null

export function getPipeline() {
  // lazily create the pipeline
  if (!_instancePromise) {
    _instancePromise = pipeline('sentiment-analysis', 'Xenova/distilbert-base-uncased-finetuned-sst-2-english', {
      // dtype: 'q4', // optionally enable quantized model for faster download
      // device: 'webgpu', // uncomment to attempt WebGPU
    })
  }
  return _instancePromise
}
