import express from 'express'
import { PrismaClient } from "./generated/prisma/client.js";
import cors from 'cors'
const prisma = new PrismaClient()

const app = express()
app.use(express.json())
app.use(cors())


app.get('/usuarios', async (req, res) => {
   
    const users = await prisma.user.findMany()

    res.status(200).json(users)
})

app.post('/usuarios', async (req, res)=>{   /*e tudo await precisa de uma async "asincrona"*/

    /*tUDO ISSO E UMA RPOMISSE E PRECISA DE UM await */
  
    const user =  await prisma.user.create({
        data: {
            email: req.body.email,
            age: req.body.age,
            name: req.body.name
        }
    })
    

    res.status(201).json(user)
})

app.listen(3000)

// Diego
//senha : KwSexauoJsH6VZp6


//UPDATE
app.put('/usuarios/:id', async (req, res)=>{   /*e tudo await precisa de uma async "asincrona"*/

    /*tUDO ISSO E UMA RPOMISSE E PRECISA DE UM await */
  
    const user =  await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            email: req.body.email,
            age: req.body.age,
            name: req.body.name
        }
    })
    

    res.status(200).json(user)
})


app.delete('/usuarios/:id' , async (req, res) => {
    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })

    res.status(204).json({ message: 'user deleted successfully' })
})