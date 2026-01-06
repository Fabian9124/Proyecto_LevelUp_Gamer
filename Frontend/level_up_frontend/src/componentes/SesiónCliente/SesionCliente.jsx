import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../utils/auth';
import './SesionCliente.css';

// Reusable regiones/comunas (copiado de FormularioRegistro)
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
// URL base de la API
const API_URL = 'http://localhost:8081/api/usuarios';
const TODAY = new Date().toISOString().slice(0, 10);
// Componente para la sesión del cliente y edición de perfil
export default function SesionCliente() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        id: null, nombre: '', apellido: '', rut: '', telefono: '', correoUsuario: '', confirmarCorreo: '', fechaNacimiento: '', contrasena: '', confirmarContrasena: '', region: '', comuna: '', direccion: '', aceptaTerminos: false, activo: true
    });
    const [comunas, setComunas] = useState([]);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [saveMsg, setSaveMsg] = useState('');
    const timersRef = useRef([]);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showChangePassword, setShowChangePassword] = useState(false);
    const [editing, setEditing] = useState(false);
    const [originalForm, setOriginalForm] = useState(null);
    // Cargar datos del usuario al montar el componente
    useEffect(() => {
    // Cargar usuario desde localStorage: buscar 'sesionCliente' o 'sesionUsuario' primero, luego claves antiguas por compatibilidad
    let sesion = JSON.parse(localStorage.getItem('sesionCliente') || 'null');
    if (!sesion) sesion = JSON.parse(localStorage.getItem('sesionUsuario') || 'null');
    if (!sesion) sesion = JSON.parse(localStorage.getItem('cliente') || 'null');
    if (!sesion) sesion = JSON.parse(localStorage.getItem('admin') || 'null');
    if (!sesion) sesion = JSON.parse(localStorage.getItem('sesion') || 'null');
    if (!sesion) sesion = JSON.parse(localStorage.getItem('usuario') || 'null');
        if (!sesion || (!sesion.id && !sesion.correoUsuario)) {
            // si no hay sesión, redirigir al login
            navigate('/login');
            return;
        }
        // función para cargar datos del usuario desde la API
        const cargarPorSesion = async () => {
            setLoading(true);
            try {
                let url = API_URL;
                // preferir id
                if (sesion.id) url = `${API_URL}/${sesion.id}`;
                else if (sesion.correoUsuario) url = `${API_URL}/correo/${encodeURIComponent(sesion.correoUsuario)}`;
                // llamar a la API
                const token = localStorage.getItem('token');
                const headers = {};
                if (token) headers['Authorization'] = `Bearer ${token}`;
                const res = await fetch(url, { headers });
                if (!res.ok) throw new Error('No se pudo cargar datos del usuario');
                const data = await res.json();
                setForm({
                    id: data.id || sesion.id || null,
                    nombre: data.nombre || '',
                    apellido: data.apellido || '',
                    rut: data.rut || '',
                    telefono: data.telefono || '',
                    correoUsuario: data.correoUsuario || '',
                    confirmarCorreo: data.correoUsuario || '',
                    fechaNacimiento: data.fechaNacimiento || '',
                    // No exponer hash ni valor de contraseña al cliente: siempre iniciar en blanco
                    contrasena: '',
                    confirmarContrasena: '',
                    direccion: data.direccion || '',
                    region: data.region || '',
                    comuna: data.comuna || '',
                    aceptaTerminos: !!data.aceptaTerminos,
                    activo: data.activo === undefined ? true : data.activo
                });
                setOriginalForm({
                    id: data.id || sesion.id || null,
                    nombre: data.nombre || '',
                    apellido: data.apellido || '',
                    rut: data.rut || '',
                    telefono: data.telefono || '',
                    correoUsuario: data.correoUsuario || '',
                    confirmarCorreo: data.correoUsuario || '',
                    fechaNacimiento: data.fechaNacimiento || '',
                    contrasena: '',
                    confirmarContrasena: '',
                    direccion: data.direccion || '',
                    region: data.region || '',
                    comuna: data.comuna || '',
                    aceptaTerminos: !!data.aceptaTerminos,
                    activo: data.activo === undefined ? true : data.activo
                });
                if (data.region) {
                    const lista = regionesYComunas[data.region] || [];
                    setComunas(lista);
                    // limpiar errores relacionados si vienen datos válidos
                    setErrorField('region');
                    if (data.comuna) setErrorField('comuna');
                }
            } catch (err) {
                console.error(err);
                navigate('/login');
            } finally {
                setLoading(false);
            }
        };
        cargarPorSesion();
        return () => {
            // clear any pending timeouts
            timersRef.current.forEach(t => clearTimeout(t));
            timersRef.current = [];
        };
    }, [navigate]);

    // Aplicar validaciones (copiadas y adaptadas)
    const setErrorField = (field, msg) => {
        setErrors(prev => { const n = { ...prev }; if (msg) n[field] = msg; else delete n[field]; return n; });
    };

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
    const validateConfirmarPassValue = (v) => {
        if (form.contrasena && v && form.contrasena.trim() === v.trim()) setErrorField('confirmarContrasena');
        else setErrorField('confirmarContrasena', 'Las contraseñas no coinciden.');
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

    const handleRegionChange = (region) => {
        setForm(f => ({ ...f, region, comuna: '' }));
        setComunas(regionesYComunas[region] || []);
        if (region && region.trim() !== '') setErrorField('region'); else setErrorField('region', 'Seleccione una región.');
    };

    const handleSave = async (e) => {
        e.preventDefault();
        // realizar validación global rápida (sincrónica) similar a FormularioRegistro
        const newErrors = { ...errors };
        if (!form.region || form.region.trim() === '') newErrors.region = 'Seleccione una región.'; else delete newErrors.region;
        if (comunas.length > 0) {
            if (!form.comuna || form.comuna.trim() === '') newErrors.comuna = 'Seleccione una comuna.'; else delete newErrors.comuna;
        }
        // actualizar estado de errores y decidir si seguimos
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) {
            setSaveMsg('Corrija los errores antes de guardar.');
            timersRef.current.push(setTimeout(() => setSaveMsg(''), 3000));
            return;
        }
        // comprobar que si se ingresó contraseña, coincida con confirmar Contraseña
        if (form.contrasena && form.contrasena.trim() !== '' && form.contrasena !== form.confirmarContrasena) {
            setErrorField('confirmarContrasena', 'Las contraseñas no coinciden.');
            setSaveMsg('Corrija las contraseñas.');
            return;
        }
        setLoading(true);
            try {
                // Construir payload y solo incluir `contrasena` si el usuario pidió cambiarla
                const payload = {
                    nombre: form.nombre,
                    apellido: form.apellido,
                    rut: form.rut,
                    telefono: form.telefono,
                    correoUsuario: form.correoUsuario,
                    fechaNacimiento: form.fechaNacimiento,
                    direccion: form.direccion,
                    region: form.region,
                    comuna: form.comuna,
                    aceptaTerminos: !!form.aceptaTerminos,
                    activo: !!form.activo
                };
                if (showChangePassword && form.contrasena && form.contrasena.trim() !== '') {
                    payload.contrasena = form.contrasena;
                }
            const token = localStorage.getItem('token');
            const headers = { 'Content-Type': 'application/json' };
            if (token) headers['Authorization'] = `Bearer ${token}`;
            const res = await fetch(`${API_URL}/${form.id}`, { method: 'PUT', headers, body: JSON.stringify(payload) });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.message || `Error servidor (${res.status})`);
            }
            setSaveMsg('Sus datos se guardaron correctamente');
            // Salir de modo edición
            setEditing(false);
            timersRef.current.push(setTimeout(() => setSaveMsg(''), 3000));
        } catch (err) {
            console.error(err);
            setSaveMsg(err.message || 'Error guardando datos');
            timersRef.current.push(setTimeout(() => setSaveMsg(''), 3000));
        } finally {
            setLoading(false);
        }
    };
    // Función para cerrar sesión
    const handleLogout = () => {
        logout(true);
    };
    // Renderizado del componente
    return (
        <div className="perfil-cliente-card">
            <div className="perfil-cliente-header">
                <h5>
                    <i className="bi bi-person-circle me-2"></i>
                    Mi Perfil
                </h5>
                <div>
                    <button className="btn btn-outline-light" type="button" onClick={() => { logout(true); }}>
                        <i className="bi bi-box-arrow-right me-2"></i>
                        Cerrar sesión
                    </button>
                </div>
            </div>
            <div className="perfil-cliente-body">
                    {loading && (
                        <div className="spinner-container">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Cargando...</span>
                            </div>
                        </div>
                    )}
                    {!loading && (
                    <form onSubmit={handleSave} className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label">Nombre</label>
                            <input readOnly={!editing} disabled={!editing} className={`form-control ${errors.nombre ? 'is-invalid' : form.nombre ? 'is-valid' : ''}`} value={form.nombre} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, nombre: v })); validateNombreValue(v); }} required />
                            <div className="invalid-feedback">{errors.nombre}</div>
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Apellido</label>
                            <input readOnly={!editing} disabled={!editing} className={`form-control ${errors.apellido ? 'is-invalid' : form.apellido ? 'is-valid' : ''}`} value={form.apellido} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, apellido: v })); validateApellidoValue(v); }} required />
                            <div className="invalid-feedback">{errors.apellido}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">RUT</label>
                            <input readOnly={!editing} disabled={!editing} className={`form-control ${errors.rut ? 'is-invalid' : form.rut ? 'is-valid' : ''}`} value={form.rut} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, rut: v })); validateRutValue(v); }} />
                            <div className="invalid-feedback">{errors.rut}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Teléfono</label>
                            <input readOnly={!editing} disabled={!editing} className={`form-control ${errors.telefono ? 'is-invalid' : form.telefono ? 'is-valid' : ''}`} value={form.telefono} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, telefono: v })); validateTelefonoValue(v); }} />
                            <div className="invalid-feedback">{errors.telefono}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Correo</label>
                            <input readOnly={!editing} disabled={!editing} type="email" className={`form-control ${errors.correoUsuario ? 'is-invalid' : form.correoUsuario ? 'is-valid' : ''}`} value={form.correoUsuario} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, correoUsuario: v })); validateCorreoValue(v); }} required />
                            <div className="invalid-feedback">{errors.correoUsuario}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Confirmar correo</label>
                            <input readOnly={!editing} disabled={!editing} type="email" className={`form-control ${errors.confirmarCorreo ? 'is-invalid' : form.confirmarCorreo ? 'is-valid' : ''}`} value={form.confirmarCorreo} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, confirmarCorreo: v })); validateConfirmarCorreoValue(v); }} required />
                            <div className="invalid-feedback">{errors.confirmarCorreo}</div>
                        </div>

                        {/* Contraseña: no mostrar hash. Mostrar sección de cambio de contraseña bajo demanda */}
                        <div className="col-12">
                            <button type="button" className={`btn ${showChangePassword ? 'btn-outline-danger' : 'btn-outline-primary'}`} onClick={() => {
                                // Al pedir cambiar la contraseña entramos a modo edición y mostramos los campos
                                if (!editing) setEditing(true);
                                if (showChangePassword) {
                                    // cancelar modificación: limpiar campos y errores relacionados
                                    setForm(f => ({ ...f, contrasena: '', confirmarContrasena: '' }));
                                    setErrorField('contrasena');
                                    setErrorField('confirmarContrasena');
                                    setShowPassword(false);
                                    setShowConfirmPassword(false);
                                    setShowChangePassword(false);
                                    return;
                                }
                                setShowChangePassword(true);
                            }}>
                                <i className={`bi ${showChangePassword ? 'bi-x-circle' : 'bi-key'} me-2`}></i>
                                {showChangePassword ? 'Cancelar cambio de contraseña' : 'Cambiar contraseña'}
                            </button>
                        </div>

                        {showChangePassword && (
                            <div className="col-12 password-change-section">
                                <h6 className="mb-3">
                                    <i className="bi bi-shield-lock me-2"></i>
                                    Cambiar contraseña
                                </h6>
                                <div className="row g-3">
                                    <div className="col-md-6 position-relative">
                                        <label className="form-label">Nueva contraseña</label>
                                        <div className="input-with-icons">
                                            <input readOnly={!editing} disabled={!editing} type={showPassword ? 'text' : 'password'} className={`form-control ${errors.contrasena ? 'is-invalid' : form.contrasena ? 'is-valid' : ''}`} value={form.contrasena} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, contrasena: v })); validatePassValue(v); }} />
                                            <i
                                                className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} toggle-pass ${!editing ? 'disabled-eye' : ''}`}
                                                role="button"
                                                tabIndex={editing ? 0 : -1}
                                                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                                aria-disabled={!editing}
                                                onClick={() => { if (editing) setShowPassword(s => !s); }}
                                            />
                                        </div>
                                        <div className="invalid-feedback">{errors.contrasena}</div>
                                    </div>

                                    <div className="col-md-6 position-relative">
                                        <label className="form-label">Confirmar nueva contraseña</label>
                                        <div className="input-with-icons">
                                            <input readOnly={!editing} disabled={!editing} type={showConfirmPassword ? 'text' : 'password'} className={`form-control ${errors.confirmarContrasena ? 'is-invalid' : form.confirmarContrasena ? 'is-valid' : ''}`} value={form.confirmarContrasena} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, confirmarContrasena: v })); validateConfirmarPassValue(v); }} />
                                            <i
                                                className={`bi ${showConfirmPassword ? 'bi-eye-slash' : 'bi-eye'} toggle-pass ${!editing ? 'disabled-eye' : ''}`}
                                                role="button"
                                                tabIndex={editing ? 0 : -1}
                                                aria-label={showConfirmPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                                aria-disabled={!editing}
                                                onClick={() => { if (editing) setShowConfirmPassword(s => !s); }}
                                            />
                                        </div>
                                        <div className="invalid-feedback">{errors.confirmarContrasena}</div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="col-md-6">
                            <label className="form-label">Fecha de nacimiento</label>
                            <input readOnly={!editing} disabled={!editing} type="date" min="1940-01-01" max={TODAY} className={`form-control ${errors.fechaNacimiento ? 'is-invalid' : form.fechaNacimiento ? 'is-valid' : ''}`} value={form.fechaNacimiento} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, fechaNacimiento: v })); validateFechaNacimientoValue(v); }} />
                            <div className="invalid-feedback">{errors.fechaNacimiento}</div>
                        </div>

                        <div className="w-100" />

                        <div className="col-md-6">
                            <label className="form-label">Región</label>
                            <select readOnly={!editing} disabled={!editing} className={`form-select ${errors.region ? 'is-invalid' : form.region ? 'is-valid' : ''}`} value={form.region} onChange={e => handleRegionChange(e.target.value)}>
                                <option value="">Seleccione región</option>
                                {Object.keys(regionesYComunas).map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                            <div className="invalid-feedback">{errors.region}</div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Comuna</label>
                            <select readOnly={!editing} disabled={!editing || comunas.length === 0} className={`form-select ${errors.comuna ? 'is-invalid' : form.comuna ? 'is-valid' : ''}`} value={form.comuna} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, comuna: v })); validateComunaValue(v); }}>
                                <option value="">Comuna</option>
                                {comunas.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <div className="invalid-feedback">{errors.comuna}</div>
                        </div>

                        <div className="col-md-12">
                            <label className="form-label">Dirección</label>
                            <input readOnly={!editing} disabled={!editing} className={`form-control ${errors.direccion ? 'is-invalid' : form.direccion ? 'is-valid' : ''}`} value={form.direccion} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, direccion: v })); validateCalleValue(v); }} />
                            <div className="invalid-feedback">{errors.direccion}</div>
                        </div>

                        <div className="col-12">
                            <div className="form-check">
                                <input readOnly={!editing} disabled={!editing} className={`form-check-input ${errors.aceptaTerminos ? 'is-invalid' : form.aceptaTerminos ? 'is-valid' : ''}`} type="checkbox" checked={form.aceptaTerminos} onChange={e => { const v = e.target.checked; setForm(f => ({ ...f, aceptaTerminos: v })); validateTerminosValue(v); }} id="aceptaPerfil" />
                                <label className="form-check-label ms-2" htmlFor="aceptaPerfil">Acepta las condiciones</label>
                                <div className="invalid-feedback">{errors.aceptaTerminos}</div>
                            </div>
                        </div>

                        <div className="col-12 d-flex justify-content-between align-items-center mt-4">
                            {/* Persistent toggle Edit button: stays visible, changes color when active */}
                            <button type="button" className={`btn ${editing ? 'btn-success' : 'btn-outline-primary'}`} onClick={() => { if (editing) { setForm(originalForm || {}); setErrors({}); setShowChangePassword(false); setShowPassword(false); setShowConfirmPassword(false); setEditing(false); } else { setEditing(true); } }}>
                                <i className={`bi ${editing ? 'bi-x-circle' : 'bi-pencil'} me-2`}></i>
                                {editing ? 'Cancelar edición' : 'Editar perfil'}
                            </button>
                            <button type="submit" className="btn btn-primary" disabled={!editing || loading}>
                                <i className="bi bi-check-circle me-2"></i>
                                {loading ? 'Guardando...' : 'Guardar cambios'}
                            </button>
                        </div>
                    {saveMsg && <div className={`alert ${saveMsg.includes('correctamente') ? 'alert-success' : 'alert-danger'} mt-3`}>
                        <i className={`bi ${saveMsg.includes('correctamente') ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}></i>
                        {saveMsg}
                    </div>}
                    </form>
                    )}
                </div>
            </div>
    );
}
