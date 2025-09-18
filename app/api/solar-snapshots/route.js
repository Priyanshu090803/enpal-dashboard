import { prisma } from '../../../lib/prisma.js';

export async function GET(){
    const snapShots= await prisma.solarSnapshot.findMany({
        orderBy:{timestamp:'asc'},
        take:50,
    })
    return new Response(JSON.stringify(snapShots),{
        headers:{'Content-Type':"application/json"}
    })
}