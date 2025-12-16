import mongoose from 'mongoose';


const connectToMongoDB =  (url) => {
  return mongoose.connect(url).then( () => {
    console.log('Connected to MongoDB');
  } ).catch( (err) => {
    console.error('Error connecting to MongoDB', err);
  });
}
  

export { connectToMongoDB } ;