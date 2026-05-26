export interface Property {
  _id?:        string;
  title:       string;
  description: string;
  price:       number;
  type:        string;
  status:      string;
  city:        string;
  bedrooms:    number;
  bathrooms:   number;
  area:        number;
  image:       string;
  agentName:   string;
  agentPhone:  string;
  isFeatured:  boolean;
}
