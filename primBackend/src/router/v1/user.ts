import { Router } from "express";
import { SignupSchema, SigninSchema } from "../../types";
import { prisma } from "../../db";
import { AuthenticatedRequest, authMiddleware } from "../../middleware/authMiddleware";
import jwt from "jsonwebtoken";
import { configEnv } from "../../config/env-config"
import bcrypt from "bcrypt"
const router = Router();

router.post("/signup",async(req,res)=>{

        const body = req.body;
        const parsedData = SignupSchema.safeParse(body);
    
        if(!parsedData.success){
            res.status(400).json({error:"Invalid data"});
            return ;
        }

        const userExists = await prisma.user.findFirst({
            where:{
                email:parsedData.data.username,
            }
        })

        if(userExists){
            res.status(403).json({error:"User already exists"});
            return; // Adding return here to prevent duplicate creation
        }

        const hashedPassword = await bcrypt.hash(parsedData.data.password, 10);

        await prisma.user.create({
            data:{
                email:parsedData.data.username,
                password:hashedPassword,
                name:parsedData.data.name
            }
        })
        res.status(200).json({message:"Please verify your account by checking your email"
        })
    
})

router.post("/signin",async(req,res)=>{
    const body = req.body;
    const parsedData = SigninSchema.safeParse(body);

    if(!parsedData.success){
        res.status(400).json({error:"Invalid data"});
        return;
    }
    const userExists = await prisma.user.findFirst({
        where:{
            email:parsedData.data.username,            
        }
    })

    if(!userExists){
        res.status(403).json({error:"User does not exist"});
        return;
    }

    const isValid = await bcrypt.compare(parsedData.data.password,userExists.password);

    if(!isValid){
        res.status(403).json({error:"Invalid password"});
        return;
    }

    const token = jwt.sign(
        { id: userExists.id },
        configEnv.jwtSecret as string,
        { expiresIn: "1h" }
    );

    const { password: _, ...safeUser } = userExists;
    res.status(200).json({ token, userExists: safeUser });
})

router.get("/", (req, res, next) => {
  console.log("[USER ROUTE] GET / reached");
  next();
}, authMiddleware, async (req, res) => {
  console.log("[USER ROUTE] Authentication passed");

  const id = (req as AuthenticatedRequest).id;

  const user = await prisma.user.findUnique({
    where: {
      id: Number(id),
    },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  res.status(200).json({ user });
});
export const userRouter = router;