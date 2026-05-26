const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true },
  type:        { type: String, enum: ['House', 'Apartment', 'Villa', 'Studio', 'Commercial'] },
  status:      { type: String, enum: ['For Sale', 'For Rent'] },
  city:        { type: String },
  bedrooms:    { type: Number, default: 0 },
  bathrooms:   { type: Number, default: 0 },
  area:        { type: Number, default: 0 },
  image:       { type: String },
  agentName:   { type: String },
  agentPhone:  { type: String },
  isFeatured:  { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);
