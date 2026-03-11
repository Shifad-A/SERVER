//1. input json server
const jsonServer=require("json-server")
// 2. create a server using json.server
const rbuilderServer=jsonServer.create()
//3.creation of middleware
const middleware=jsonServer.defaults()
//4.router setup
const router = jsonServer.router("db.json")
//5.implementing use
rbuilderServer.use(middleware)
rbuilderServer.use(router)
//6.port creation
const port=3000 || process.env.port
//7.start server
rbuilderServer.listen(port,()=>{
    console.log("resume builder server running on the port"+port);
    
})