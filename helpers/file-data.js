import {readFile, writeFile} from 'fs/promises'
import { join } from 'path';

const fileName=join(process.cwd(),'data/users.json')

async function getData(){
    try{
        const users=await readFile(fileName,'utf-8')
        return JSON.parse(users)
    }catch(err){
        console.log(`Error is on getData function : ${err}`); 
    }
}

async function setData(data){
    try{
        await writeFile(fileName,JSON.stringify(data,null,2) )
    }catch(err){
        console.log(`Error is on setData function ${err}`);
    }
}

export {
    getData,
    setData
}
