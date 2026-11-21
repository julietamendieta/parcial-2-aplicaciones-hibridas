import Appointment from "../models/AppointmentModel.js";
import User from "../models/UserModel.js";


class AppointmentController{
    async getAll(req, res){
        try{
            const appointments = await Appointment.find().populate("client", "name email tel")
    .populate("employee", "name email")
    .populate("location", "name address")
    .populate("service", "name price");

            res.json({
                message: 'success',
                data: appointments
            })

        }catch(error){
            res.status(500).json({
                message: 'Error al obtener la lista de turnos.'
            })
        }
    }

    async getById(req, res){
        try{
            const id = req.params.id;
            const appointment = await Appointment.findById(id).populate({ path: 'client', select: '-password' })
            .populate({ path: 'employee', select: '-password' }).populate('location')
            .populate('service');
            
            if(!appointment){
                return res.status(404).json({
                    message: 'No encontrado.',
                });
            }
            res.json({
                message: 'success',
                data: appointment
            });
            

        }catch(error){
            res.status(500).json({
                message: 'Error al obtener el turno.'
            })
        }
    }

    async create(req, res){
        try{
            const {time, duration, client, employee, location, service} = req.body;
            
            if( !time || !duration || !client || !employee ||!location ||!service){
                return res.status(403).send("Complete todos los campos obligatorios.")
            }

            const employeeExists = await User.findById(employee);

            const clientExists = await User.findById(client);

            if (!employeeExists || employeeExists.role !== 'employee') {
                return res.status(404).json({
                    message: 'No hay ningún empleado registrado con ese ID.'
                });
            }

            if (!clientExists || clientExists.role !== 'client') {
                return res.status(404).json({
                    message: 'No hay ningún cliente registrado con ese ID.'
                });
            }

            const appointment = await Appointment.create({time, duration, client, employee, location, service});
            res.status(201).json({
                message: 'success',
                data: appointment
            })

        }catch(error){
            res.status(500).json({
                message: 'Error al crear el turno.'
            })
        }
    }

    async update(req, res){
        try{
            const id = req.params.id;
            const {time, duration, client, employee} = req.body;
            
            if( !time || !duration || !client || !employee){
                return response.status(403).send("Complete todos los campos obligatorios.")
            }
            const appointment = await Appointment.findByIdAndUpdate(id, {time, duration, client, employee}, {new: true, runValidators: true});

            res.json({
                message: 'success',
                data: appointment
            })

        }catch(error){
            res.status(500).json({
                message: 'Error al actualizar el turno.'
            })
        }
    }

    async delete(req, res){
        try{
            const id = req.params.id;
            const appointment = await Appointment.findByIdAndDelete(id);

            if(!appointment){
                return res.status(404).json({
                message: 'Turno no encontrado.'
            })
            }
            res.json({
                message: 'success'
            })

        }catch(error){
            res.status(500).json({
                message: 'Error al eliminar el turno.'
            })
        }
    }
}

export default AppointmentController;