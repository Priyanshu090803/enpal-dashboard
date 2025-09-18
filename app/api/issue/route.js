import {prisma} from '../../../lib/prisma.js'


export async function POST(request){
    try {
        const body = await request.json()
        const {description,userId}=body
        if (!description) {
        return new Response(JSON.stringify({ error: "Description is required" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
        });
        }
        const issue= prisma.issue.create({
            data:{
                description,
                userId:userId||null
            }
       })
        return new Response(JSON.stringify(issue), {
        status: 201,
        headers: { "Content-Type": "application/json" },
        });            
    } catch (error) {
      console.error(err);
      return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
    }
    

}