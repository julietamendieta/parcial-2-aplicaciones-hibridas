import mongoose from "mongoose";
import User from "../models/UserModel.js";
import Appointment from "../models/AppointmentModel.js";
import bcrypt from 'bcrypt';

class UserController{
    async getAll(req, res){
        try{
            const users = await User.find().select('name email tel role')
            .populate('location', 'name address time');

            res.json({
                message: 'success',
                data: users
            })

        }catch(error){
            res.status(500).json({
                message: 'Error al obtener la lista de usuarios.'
            })
        }
    }

    async getById(req, res){
        try{
            const id = req.params.id;
            const user = await User.findById(id).select('name email tel role')
            .populate('location', 'name address time');

            if(!user){
                return res.status(404).json({
                    message: 'No encontrado.',
                });
            }
            res.json({
                message: 'success',
                data: user
            });
            

        }catch(error){
            res.status(500).json({
                message: 'Error al obtener el usuario.'
            })
        }
    }

    async getApptbyUser(req, res) {
        try {
            const { userid } = req.params;

            if (!mongoose.Types.ObjectId.isValid(userid)) {
                return res.status(400).json({
                    message: 'El ID de usuario no es válido.'
                });
            }

            const requesterId = String(req.user?._id || req.user?.id || '');
            const requesterRole = req.user?.role;

            if (requesterRole !== 'admin' && requesterId !== String(userid)) {
                return res.status(403).json({
                    message: 'Acceso denegado. Solo puedes consultar tus propios turnos.'
                });
            }

            const user = await User.findById(userid);

            if (!user) {
                return res.status(404).json({
                    message: 'No hay ningún usuario registrado con ese ID.'
                });
            }

            let filter;

            if (requesterRole === 'employee') {
                filter = { employee: requesterId };
            } else if (user.role === 'client') {
                filter = { client: userid };
            } else if (user.role === 'employee') {
                filter = { employee: userid };
            } else if (user.role === 'admin') {
                filter = {};
            } else {
                return res.status(400).json({
                    message: 'Rol de usuario no reconocido.'
                });
            }

            const appts = await Appointment.find(filter)
                .populate({ path: 'client', model: User, select: 'name email role' })
                .populate({ path: 'employee', model: User, select: 'name email role' })
                .populate('location')
                .populate('service')

            return res.json({
                message: 'success',
                data: appts
            });
        } catch (error) {
            console.error('Error en getApptbyUser:', error);
            return res.status(500).json({
                message: 'Error al obtener los turnos del usuario.'
            });
        }
    }

    async create(req, res){
        try{
            const {body} = req;
            const {name, email, password, tel, role, location} = body;

            if( !name || !email || !password || !tel){
                return res.status(403).json({
                    message: "Complete todos los campos obligatorios."
                })
            }

            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(409).json({
                    message: 'Ya existe un usuario registrado con ese correo electrónico.'
                });
            }

            const assignedRole = role || 'client';
            const locationValue =
                assignedRole === 'employee' && location && mongoose.Types.ObjectId.isValid(location)
                    ? location
                    : null;

            const passwordHash = await bcrypt.hash(password, 10);
            const newUser = await User.create({
                name,
                email,
                password: passwordHash,
                tel,
                role: assignedRole,
                location: locationValue
            })
            newUser.save();
            const id = newUser._id;
            res.json({
                message: `Usuario registrado con el ID: ${id}`,
                data: newUser
            })
        }catch(error){
            res.status(500).json({
                message: 'Error al crear el usuario.'
            })
        }
    }

    async getEmployees(req, res) {
        try {
            const employees = await User.find({ role: 'employee' }).select('name role location')
            .populate('location', 'name address time');

            return res.json({
                message: 'success',
                data: employees
            });
        } catch (error) {
            return res.status(500).json({
                message: 'Error al obtener los empleados.'
            });
        }
    }

    async update(req, res){
    try{
        const id = req.params.id;
        const {name, email, password, tel, role} = req.body;

        if(req.user.role === 'client' && String(req.user._id || req.user.id) !== String(id)){
            return res.status(403).json({
                message: 'Acceso denegado.'
            });
        }

        if(!name || !email || !tel){
            return res.status(400).json({
                message: 'Faltan parámetros obligatorios.'
            });
        }

        const data = {
            name, email, tel,
            role: req.user.role === 'admin' && role ? role : undefined
        };
        if(data.role === undefined) delete data.role;

        if(password){
            data.password = await bcrypt.hash(password, 10);
        }

        const user = await User.findByIdAndUpdate(id, data, {new: true, runValidators: true});

        res.json({
            message: 'success',
            data: user
        });
    }catch(error){
        res.status(500).json({
            message: 'Error al actualizar los datos del usuario.'
        });
    }
}

    async delete(req, res){
        try{
            const id = req.params.id;
            const user = await User.findByIdAndDelete(id);

            if(!user){
                return res.status(404).json({
                message: 'Usuario no encontrado.'
            })
            }
            res.json({
                message: 'success'
            })

        }catch(error){
            res.status(500).json({
                message: 'Error al eliminar el usuario.'
            })
        }
    }
}

export default UserController;