import http from 'http'
import { getData, setData } from '../helpers/file-data.js'

const server= http.createServer(async(req,res)=>{
    res.setHeader("Content-Type","application/json")


    // -------------- GET ----------------
    if(req.url==='/users' && req.method==='GET'){
        const users=await getData()
        res.writeHead(200);
        res.end(JSON.stringify(users))
    }

    // /users/2 => ['' , 'users' ,2]
    // --------------- GET:id ---------------

    if(req.url.startsWith('/users/') && req.method==='GET'){
        const id=+req.url.split('/')[2]
        const users=await getData()
        const user=users.find(el=>el.id===id)

        if(!user){
            res.writeHead(404)
            res.end(JSON.stringify({
                succes:false,
                message:`Not found user ${id} id`
            }))
        }

        res.writeHead(200)
        res.end(JSON.stringify(user))
    }


    // ------------------ POST ----------------

    if(req.url==='/users' && req.method==='POST'){
        let body=''

        req.on('data' ,chunk=>{
            body+=chunk
        })

        req.on('end',async ()=>{
            const users=await getData()

            const newUser={
                id:users.length ? users.at(-1).id+1 : 1,
                ...JSON.parse(body)
            }
            users.push(newUser)

            await setData(users)

            res.writeHead(201)
            return res.end(JSON.stringify(newUser)) 
        })
    }
})


server.listen(3000, ()=>{
    console.log('Server is running...');
})