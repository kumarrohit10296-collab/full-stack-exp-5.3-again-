
# Example MongoDB queries for nested documents

-- Find products in Electronics category
db.products.find({ 'category.name': 'Electronics' })

-- Find products with a variant having size M
db.products.find({ 'variants.attributes.size': 'M' })

-- Add a review to a product
db.products.updateOne(
  { _id: ObjectId('<productId>') },
  { $push: { reviews: { user: 'dan', rating: 5, comment: 'Loved it' } } }
)

-- Increment stock of a specific variant by SKU
db.products.updateOne(
  { 'variants.sku': 'TS-RED-M' },
  { $inc: { 'variants.$.stock': 5 } }
)

-- Aggregate average rating per product
db.products.aggregate([
  { $unwind: '$reviews' },
  { $group: { _id: '$_id', avgRating: { $avg: '$reviews.rating' } } }
])
