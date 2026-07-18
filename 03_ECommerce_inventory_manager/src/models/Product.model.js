// mongoose schema for product model
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  tenantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tenant',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  basePrice: {
    type: Number,
    required: true,
    min: 0,
  },
  attributes: [
    {
        k: String,
        v: String
    }
  ]
}, {
    timestamps: true
});

productSchema.index({ tenantId: 1, "attributes.k": 1, "attributes.v": 1 }, { unique: true });

module.exports = mongoose.model('Product', productSchema);