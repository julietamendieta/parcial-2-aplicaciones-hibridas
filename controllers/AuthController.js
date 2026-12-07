import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/UserModel.js";

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY

class AuthController{
    
    async register(req, res){
        try{
            const {name, email, password, tel} = req.body;

            if(!name || !email || !password || !tel){
                return res.status(403).json({ message: 'Faltan parámetros obligatorios.'})
            }

            //Verificamos que el usuario no este registrado.
            const exists = await User.findOne({email});
            if(exists){
                return res.status(409).json({ message: 'El usuario ya se encuentra registrado.', data: {}})
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const newUser = await User.create({
                name, email, password: hashedPassword, tel, role: "client"
            })

            const data = {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                tel: newUser.tel,
                role: newUser.role
            }

            res.status(201).json({
                message: 'success',
                data
            })

        }catch(error){
            return res.status(500).json({
                message: "Error al registrar el usuario."
            })
        }
    }

    async login(req, res){
        try{
            const {email, password} = req.body;

            if(!email || !password){
                return res.status(400).json({ message: 'Faltan parámetros obligatorios.'})
            }

            const user = await User.findOne({email});
            if(!user){
                return res.status(401).json({ message: 'Credenciales inválidas.'})
            }

            const isValid = await bcrypt.compare(password, user.password);
            if(!isValid){
                return res.status(401).json({ message: 'Credenciales inválidas.'})
            }

            //Generamos el token
            const payload = {
                id: user._id,
                name: user.name,
                email: user.email,
                tel:user.tel,
                role:user.role
            }

            const token = jwt.sign(payload, SECRET_KEY, {expiresIn: '1h'});
            
            res.status(200).json({
                message: 'Credenciales correctas.',
                token
            })

        }catch(error){
            return res.status(500).json({
                message: "Error al iniciar sesión."
            })
        }
    }
}

export default AuthController;