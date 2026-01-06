import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:8081/api/usuarios';
// Today's date in YYYY-MM-DD for date inputs max attribute
const TODAY = new Date().toISOString().slice(0, 10);

const regionesYComunas = {
    "Arica y Parinacota": ["Arica", "Camarones", "Putre", "General Lagos"],
    "Tarapacá": ["Iquique", "Alto Hospicio", "Pozo Almonte", "Camiña", "Colchane", "Huara", "Pica"],
    "Antofagasta": ["Antofagasta", "Mejillones", "Sierra Gorda", "Taltal", "Calama", "Ollagüe", "San Pedro de Atacama", "Tocopilla", "María Elena"],
    "Atacama": ["Copiapó", "Caldera", "Tierra Amarilla", "Chañaral", "Diego de Almagro", "Vallenar", "Alto del Carmen", "Freirina", "Huasco"],
    "Coquimbo": ["La Serena", "Coquimbo", "Andacollo", "La Higuera", "Paiguano", "Vicuña", "Illapel", "Canela", "Los Vilos", "Salamanca", "Ovalle", "Combarbalá", "Monte Patria", "Punitaqui", "Río Hurtado"],
    "Valparaíso": ["Valparaíso", "Viña del Mar", "Concón", "Quilpué", "Villa Alemana", "Limache", "Quillota", "San Antonio", "San Felipe", "Los Andes", "Petorca", "La Ligua", "Olmué", "Puchuncaví", "Cartagena", "Casablanca", "Hijuelas", "Llaillay", "Nogales", "Putaendo", "San Esteban", "Santa María", "Santo Domingo", "Zapallar", "Cabildo", "Catemu", "El Tabo", "La Cruz", "El Quisco", "Isla de Pascua", "Juan Fernández"],
    "Metropolitana de Santiago": ["Santiago", "Cerrillos", "Cerro Navia", "Conchalí", "El Bosque", "Estación Central", "Huechuraba", "Independencia", "La Cisterna", "La Florida", "La Granja", "La Pintana", "La Reina", "Las Condes", "Lo Barnechea", "Lo Espejo", "Lo Prado", "Macul", "Maipú", "Ñuñoa", "Pedro Aguirre Cerda", "Peñalolén", "Providencia", "Pudahuel", "Quilicura", "Quinta Normal", "Recoleta", "Renca", "San Joaquín", "San Miguel", "San Ramón", "Vitacura", "Puente Alto", "Pirque", "San José de Maipo", "Colina", "Lampa", "Tiltil", "San Bernardo", "Buin", "Calera de Tango", "Paine", "Melipilla", "Alhué", "Curacaví", "María Pinto", "San Pedro", "Talagante", "El Monte", "Isla de Maipo", "Padre Hurtado", "Peñaflor"],
    "O'Higgins": ["Rancagua", "Codegua", "Coinco", "Coltauco", "Doñihue", "Graneros", "Las Cabras", "Machalí", "Malloa", "Mostazal", "Olivar", "Peumo", "Pichidegua", "Quinta de Tilcoco", "Rengo", "Requínoa", "San Vicente", "Pichilemu", "La Estrella", "Litueche", "Marchigüe", "Navidad", "Paredones", "San Fernando", "Chépica", "Chimbarongo", "Lolol", "Nancagua", "Palmilla", "Peralillo", "Placilla", "Pumanque", "Santa Cruz"],
    "Maule": ["Talca", "Constitución", "Curepto", "Empedrado", "Maule", "Pelarco", "Pencahue", "Río Claro", "San Clemente", "San Rafael", "Cauquenes", "Chanco", "Pelluhue", "Curicó", "Hualañé", "Licantén", "Molina", "Rauco", "Romeral", "Sagrada Familia", "Teno", "Vichuquén", "Linares", "Colbún", "Longaví", "Parral", "Retiro", "San Javier", "Villa Alegre", "Yerbas Buenas"],
    "Ñuble": ["Chillán", "Bulnes", "Chillán Viejo", "El Carmen", "Pemuco", "Pinto", "Quillón", "San Ignacio", "Yungay", "Cobquecura", "Coelemu", "Ninhue", "Portezuelo", "Quirihue", "Ránquil", "Treguaco", "San Carlos", "Coihueco", "Ñiquén", "San Fabián", "San Nicolás"],
    "Biobío": ["Concepción", "Coronel", "Chiguayante", "Florida", "Hualqui", "Lota", "Penco", "San Pedro de la Paz", "Santa Juana", "Talcahuano", "Tomé", "Hualpén", "Lebu", "Arauco", "Cañete", "Contulmo", "Curanilahue", "Los Álamos", "Tirúa", "Los Ángeles", "Antuco", "Cabrero", "Laja", "Mulchén", "Nacimiento", "Negrete", "Quilaco", "Quilleco", "San Rosendo", "Santa Bárbara", "Tucapel", "Yumbel", "Alto Biobío"],
    "Araucanía": ["Temuco", "Carahue", "Cholchol", "Cunco", "Curarrehue", "Freire", "Galvarino", "Gorbea", "Lautaro", "Loncoche", "Melipeuco", "Nueva Imperial", "Padre Las Casas", "Perquenco", "Pitrufquén", "Pucón", "Saavedra", "Teodoro Schmidt", "Toltén", "Vilcún", "Villarrica", "Angol", "Collipulli", "Curacautín", "Ercilla", "Lonquimay", "Los Sauces", "Lumaco", "Purén", "Renaico", "Traiguén", "Victoria"],
    "Los Ríos": ["Valdivia", "Corral", "Lanco", "Mariquina", "Máfil", "Paillaco", "Panguipulli", "La Unión", "Futrono", "Lago Ranco", "Río Bueno"],
    "Los Lagos": ["Puerto Montt", "Calbuco", "Cochamó", "Fresia", "Frutillar", "Los Muermos", "Llanquihue", "Maullín", "Puerto Varas", "Osorno", "Puerto Octay", "Purranque", "Puyehue", "Río Negro", "San Juan de la Costa", "San Pablo", "Ancud", "Castro", "Chaitén", "Chonchi", "Curaco de Vélez", "Dalcahue", "Futaleufú", "Hualaihué", "Palena", "Puqueldón", "Queilén", "Quellón", "Quemchi", "Quinchao"],
    "Aysén": ["Coyhaique", "Lago Verde", "Aysén", "Cisnes", "Guaitecas", "Cochrane", "O'Higgins", "Tortel", "Chile Chico", "Río Ibáñez"],
    "Magallanes y de la Antártica Chilena": ["Punta Arenas", "Laguna Blanca", "Río Verde", "San Gregorio", "Cabo de Hornos", "Antártica", "Porvenir", "Primavera", "Timaukel", "Natales", "Torres del Paine"]
};

// Componente para crear un nuevo cliente
export function CrearCliente() {
    const navigate = useNavigate();
    // Estado del formulario    
    const [form, setForm] = useState({
        nombre: '', apellido: '', rut: '', telefono: '', correoUsuario: '', confirmarCorreo: '', contrasena: '', fechaNacimiento: '', region: '', comuna: '', direccion: '', aceptaTerminos: false
    });
    const [comunas, setComunas] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const timersRef = useRef([]);

    useEffect(() => {
        return () => {
            // cleanup any pending timeouts
            timersRef.current.forEach(t => clearTimeout(t));
            timersRef.current = [];
        };
    }, []);
    const [errors, setErrors] = useState({});
    // Manejar cambio de región y actualizar comunas
    const handleRegionChange = (region) => {
        setForm(f => ({ ...f, region, comuna: '' }));
        setComunas(regionesYComunas[region] || []);
    };

    // helper to set field error or clear
    const setErrorField = (field, msg) => {
        setErrors(prev => {
            const next = { ...prev };
            if (msg) next[field] = msg;
            else delete next[field];
            return next;
        });
    };

    // per-field validators (same rules as FormularioRegistro)
    const validateNombreValue = (v) => {
        if (/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,50}$/.test(v.trim())) setErrorField('nombre');
        else setErrorField('nombre', 'El nombre debe tener al menos 3 letras y no contener números.');
    };
    const validateApellidoValue = (v) => {
        if (/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,100}$/.test(v.trim())) setErrorField('apellido');
        else setErrorField('apellido', 'El Apellido debe tener al menos 3 letras y no contener números.');
    };
    const validateRutValue = (v) => {
        if (/^([0-9]{1,2}\.[0-9]{3}\.[0-9]{3}-[\dkK]|[0-9]{7,9}-[\dkK])$/.test(v.trim())) setErrorField('rut');
        else setErrorField('rut', 'El RUT debe tener el formato correcto (ej: 11.111.111-1) seguidos de guion y dígito verificador.');
    };
    const validateTelefonoValue = (v) => {
        // Permitir +569 seguido de 8 dígitos, o número local de 9 dígitos (ej: 912345678)
        if (/^(?:\+569\d{8}|\d{9})$/.test(v.trim())) setErrorField('telefono');
        else setErrorField('telefono', 'El teléfono debe tener el formato +56912345678 o 912345678 (9 dígitos).');
    };
    const validateCorreoValue = (v) => {
        const regexCorreo = /^[a-zA-Z0-9._%+-]{1,64}@(duocuc\.cl|profesor\.duoc\.cl|gmail\.com|levelup\.cl)$/;
        if (regexCorreo.test(v.trim())) setErrorField('correoUsuario');
        else setErrorField('correoUsuario', 'Ingrese un correo válido con máximo 64 caracteres antes del @ y dominio @duocuc.cl, @profesor.duoc.cl, @gmail.com o @levelup.cl.');
        if (form.confirmarCorreo && form.confirmarCorreo.trim() !== '') {
            if (v.trim() === form.confirmarCorreo.trim()) setErrorField('confirmarCorreo');
            else setErrorField('confirmarCorreo', 'Los correos no coinciden.');
        }
    };
    const validateConfirmarCorreoValue = (v) => {
        if (form.correoUsuario.trim() === v.trim()) setErrorField('confirmarCorreo');
        else setErrorField('confirmarCorreo', 'Los correos no coinciden.');
    };
    const validateFechaNacimientoValue = (v) => {
        if (!v) { setErrorField('fechaNacimiento', 'Por favor, ingrese su fecha de nacimiento.'); return; }
        const hoy = new Date();
        const nacimiento = new Date(v);
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const mes = hoy.getMonth() - nacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
        if (edad < 18) setErrorField('fechaNacimiento', 'Debe ser mayor de 18 años para registrarse.');
        else setErrorField('fechaNacimiento');
    };
    const validatePassValue = (v) => {
        if (/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,100}$/.test(v.trim())) setErrorField('contrasena');
        else setErrorField('contrasena', 'La contraseña debe tener al menos 8 caracteres, incluyendo una mayúscula, una minúscula, un número y un carácter especial.');
    };
    const validateCalleValue = (v) => {
        const valor = v.trim();
        const tieneLetras = /[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(valor);
        const tieneNumero = /[0-9]/.test(valor);
        if (!tieneLetras && !tieneNumero) setErrorField('direccion', 'La dirección debe contener letras y un número.');
        else if (!tieneLetras) setErrorField('direccion', 'La dirección debe contener al menos letras.');
        else if (!tieneNumero) setErrorField('direccion', 'La dirección debe contener al menos un número.');
        else if (valor.length > 300) setErrorField('direccion', 'La dirección no puede exceder los 300 caracteres.');
        else setErrorField('direccion');
    };
    const validateComunaValue = (v) => {
        if (v && v.trim() !== '') setErrorField('comuna');
        else setErrorField('comuna', 'Seleccione una comuna.');
    };
    const validateTerminosValue = (v) => {
        if (v) setErrorField('aceptaTerminos');
        else setErrorField('aceptaTerminos', 'Debe aceptar los términos para continuar.');
    };

    function validate() {
        const e = {};
        if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,50}$/.test(form.nombre.trim())) e.nombre = 'El nombre debe tener al menos 3 letras y no contener números.';
        if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,100}$/.test(form.apellido.trim())) e.apellido = 'El Apellido debe tener al menos 3 letras y no contener números.';
        if (!/^([0-9]{1,2}\.[0-9]{3}\.[0-9]{3}-[\dkK]|[0-9]{7,9}-[\dkK])$/.test(form.rut.trim())) e.rut = 'El RUT debe tener el formato correcto (ej: 11.111.111-1) seguidos de guion y dígito verificador.';
        if (!/^(?:\+569\d{8}|\d{9})$/.test(form.telefono.trim())) e.telefono = 'El teléfono debe tener el formato +56912345678 o 912345678 (9 dígitos).';
        const regexCorreo = /^[a-zA-Z0-9._%+-]{1,64}@(duocuc\.cl|profesor\.duoc\.cl|gmail\.com|levelup\.cl)$/;
        if (!regexCorreo.test(form.correoUsuario.trim())) e.correoUsuario = 'Ingrese un correo válido con máximo 64 caracteres antes del @ y dominio @duocuc.cl, @profesor.duoc.cl, @gmail.com o @levelup.cl.';
        if (form.correoUsuario.trim() !== form.confirmarCorreo.trim()) e.confirmarCorreo = 'Los correos no coinciden.';
        if (!form.fechaNacimiento) e.fechaNacimiento = 'Por favor, ingrese su fecha de nacimiento.'; else {
            const hoy = new Date();
            const nacimiento = new Date(form.fechaNacimiento);
            let edad = hoy.getFullYear() - nacimiento.getFullYear();
            const mes = hoy.getMonth() - nacimiento.getMonth();
            if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
            if (edad < 18) e.fechaNacimiento = 'Debe ser mayor de 18 años para registrarse.';
        }
        if (!/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,100}$/.test(form.contrasena)) e.contrasena = 'La contraseña debe tener al menos 8 caracteres, incluyendo una mayúscula, una minúscula, un número y un carácter especial.';
        const valorCalle = form.direccion.trim();
        const tieneLetras = /[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(valorCalle);
        const tieneNumero = /[0-9]/.test(valorCalle);
        if (!tieneLetras && !tieneNumero) e.direccion = 'La dirección debe contener letras y un número.';
        else if (!tieneLetras) e.direccion = 'La dirección debe contener al menos letras.';
        else if (!tieneNumero) e.direccion = 'La dirección debe contener al menos un número.';
        else if (valorCalle.length > 300) e.direccion = 'La dirección no puede exceder los 300 caracteres.';
        if (!form.region) e.region = 'Seleccione una región.';
        if (!form.comuna) e.comuna = 'Seleccione una comuna.';
        if (!form.aceptaTerminos) e.aceptaTerminos = 'Debe aceptar los términos para continuar.';
        setErrors(e);
        return Object.keys(e).length === 0;
    }
    // Manejar envío del formulario
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        // Validaciones
        setError(null);
        if (!validate()) {
            setLoading(false);
            setError('Por favor corrija los errores en el formulario.');
            // clear error after 3s
            timersRef.current.push(setTimeout(() => setError(null), 3000));
            return;
        }
        // Construir payload para la API que sirve para crear el cliente
        const payload = {
            nombre: form.nombre,
            apellido: form.apellido,
            rut: form.rut,
            correoUsuario: form.correoUsuario,
            contrasena: form.contrasena,
            telefono: form.telefono,
            fechaNacimiento: form.fechaNacimiento,
            direccion: form.direccion,
            region: form.region,
            comuna: form.comuna,
            aceptaTerminos: !!form.aceptaTerminos,
            activo: true,
            rol: 'CLIENTE'
        };
        // Enviar solicitud a la API
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Content-Type': 'application/json' };
            if (token) headers['Authorization'] = `Bearer ${token}`;
            const res = await fetch(`${API_URL}/cliente`, {
                method: 'POST',
                headers,
                body: JSON.stringify(payload)
            });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.message || `Error servidor (${res.status})`);
            }
            // Mostrar mensaje de éxito y redirigir
            setSuccess(true);
            timersRef.current.push(setTimeout(() => {
                setSuccess(false);
                navigate('/admin');
            }, 3000));
        } catch (err) {
            console.error('Error creando cliente:', err);
            setError(err.message || 'Error al crear cliente');
            timersRef.current.push(setTimeout(() => setError(null), 3000));
        } finally {
            setLoading(false);
        }
    };

    // Renderizar el formulario de creación
    return (
        <div className="container mt-5">
            <div className="card shadow-lg">
                <div className="card-header bg-primary text-white text-center"><h4>Crear Cliente</h4></div>
                <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    {success && <div className="alert alert-success">Sus datos se guardaron correctamente</div>}
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label">Nombre</label>
                            <input className={`form-control ${errors.nombre ? 'is-invalid' : form.nombre ? 'is-valid' : ''}`} value={form.nombre} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, nombre: v })); validateNombreValue(v); }} required />
                            <div className="invalid-feedback">{errors.nombre}</div>
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Apellido</label>
                            <input className={`form-control ${errors.apellido ? 'is-invalid' : form.apellido ? 'is-valid' : ''}`} value={form.apellido} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, apellido: v })); validateApellidoValue(v); }} required />
                            <div className="invalid-feedback">{errors.apellido}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">RUT</label>
                            <input className={`form-control ${errors.rut ? 'is-invalid' : form.rut ? 'is-valid' : ''}`} value={form.rut} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, rut: v })); validateRutValue(v); }} />
                            <div className="invalid-feedback">{errors.rut}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Teléfono</label>
                            <input className={`form-control ${errors.telefono ? 'is-invalid' : form.telefono ? 'is-valid' : ''}`} value={form.telefono} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, telefono: v })); validateTelefonoValue(v); }} />
                            <div className="invalid-feedback">{errors.telefono}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Correo</label>
                            <input type="email" className={`form-control ${errors.correoUsuario ? 'is-invalid' : form.correoUsuario ? 'is-valid' : ''}`} value={form.correoUsuario} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, correoUsuario: v })); validateCorreoValue(v); }} required />
                            <div className="invalid-feedback">{errors.correoUsuario}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Confirmar correo</label>
                            <input type="email" className={`form-control ${errors.confirmarCorreo ? 'is-invalid' : form.confirmarCorreo ? 'is-valid' : ''}`} value={form.confirmarCorreo} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, confirmarCorreo: v })); validateConfirmarCorreoValue(v); }} required />
                            <div className="invalid-feedback">{errors.confirmarCorreo}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Contraseña</label>
                            <input type="password" className={`form-control ${errors.contrasena ? 'is-invalid' : form.contrasena ? 'is-valid' : ''}`} value={form.contrasena} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, contrasena: v })); validatePassValue(v); }} required />
                            <div className="invalid-feedback">{errors.contrasena}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Fecha de nacimiento</label>
                            <input type="date" min="1940-01-01" max={TODAY} className={`form-control ${errors.fechaNacimiento ? 'is-invalid' : form.fechaNacimiento ? 'is-valid' : ''}`} value={form.fechaNacimiento} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, fechaNacimiento: v })); validateFechaNacimientoValue(v); }} />
                            <div className="invalid-feedback">{errors.fechaNacimiento}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Región</label>
                            <select className={`form-select ${errors.region ? 'is-invalid' : form.region ? 'is-valid' : ''}`} value={form.region} onChange={e => { handleRegionChange(e.target.value); if (e.target.value) setErrorField('region'); else setErrorField('region','Seleccione una región.'); }}>
                                <option value="">Seleccione región</option>
                                {Object.keys(regionesYComunas).map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                            <div className="invalid-feedback">{errors.region}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Comuna</label>
                            <select className={`form-select ${errors.comuna ? 'is-invalid' : form.comuna ? 'is-valid' : ''}`} value={form.comuna} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, comuna: v })); validateComunaValue(v); }} disabled={!form.region}>
                                <option value="">Comuna</option>
                                {comunas.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <div className="invalid-feedback">{errors.comuna}</div>
                        </div>

                        <div className="col-md-12">
                            <label className="form-label">Dirección</label>
                            <input className={`form-control ${errors.direccion ? 'is-invalid' : form.direccion ? 'is-valid' : ''}`} value={form.direccion} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, direccion: v })); validateCalleValue(v); }} />
                            <div className="invalid-feedback">{errors.direccion}</div>
                        </div>

                        <div className="col-12">
                            <div className="form-check">
                                <input className={`form-check-input ${errors.aceptaTerminos ? 'is-invalid' : form.aceptaTerminos ? 'is-valid' : ''}`} type="checkbox" id="acepta" checked={form.aceptaTerminos} onChange={e => { const v = e.target.checked; setForm(f => ({ ...f, aceptaTerminos: v })); validateTerminosValue(v); }} />
                                <label className="form-check-label" htmlFor="acepta">Acepta las condiciones</label>
                                <div className="invalid-feedback">{errors.aceptaTerminos}</div>
                            </div>
                        </div>

                        <div className="col-12 d-flex justify-content-between mt-3">
                            <button type="button" className="btn btn-secondary" onClick={() => navigate('/admin')}>Cancelar</button>
                            <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Creando...' : 'Crear Cliente'}</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default CrearCliente;
