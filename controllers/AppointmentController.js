import Appointment from "../models/AppointmentModel.js";
import User from "../models/UserModel.js";


class AppointmentController{
    async getAll(req, res){
        try{
            const filter = req.user?.role === 'employee'
                ? { employee: req.user._id || req.user.id }
                : {};

            const appointments = await Appointment.find(filter)
            .populate("client", "name email tel")
            .populate("employee", "name email")
            .populate("location", "name address")
            .populate("service", "name");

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

            const employeeId = String(appointment.employee?._id || appointment.employee || '');
            const requesterId = String(req.user?._id || req.user?.id || '');

            if (req.user?.role === 'employee' && employeeId !== requesterId) {
                return res.status(403).json({
                    message: 'Acceso denegado. Este turno no está asignado a ti.'
                });
            }

            return res.json({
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
                return res.status(400).json({
                    message: 'Complete todos los campos obligatorios.'
                })
            }

            if (duration <= 1 || duration > 4) {
                return res.status(400).json({
                    message: 'La duración debe ser de 1 hora como mínimo y de 4 horas como máximo.'
                });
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
            const {time, duration, client, employee, location, service} = req.body;
            
            if( !time || !duration || !client || !employee ||!location ||!service){
                return res.status(400).json({
                    message: 'Complete todos los campos obligatorios.'
                })
            }

            const employeeExists = await User.findById(employee);
                if (!employeeExists || employeeExists.role !== "employee") {
                    return res.status(404).json({
                        message: "No hay ningún empleado registrado con ese ID."
                    });
                }

                const clientExists = await User.findById(client);
                if (!clientExists || clientExists.role !== "client") {
                    return res.status(404).json({
                        message: "No hay ningún cliente registrado con ese ID."
                    });
                }

            const appointment = await Appointment.findByIdAndUpdate(id, {time, duration, client, employee, location, service}, {new: true, runValidators: true})
            .populate("client", "name email tel")
            .populate("employee", "name email")
            .populate("location", "name address")
            .populate("service", "name");

            if (!appointment) {
            return res.status(404).json({
                message: "Turno no encontrado."
            });
        }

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