import React, { useEffect, useState } from 'react';
import './FormularioRegistro.css';

// Datos de regiones y comunas de Chile (completo)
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
// URL de la API para el registro y verificación
const API_URL = 'http://localhost:8081/api/usuarios/cliente';
const CHECK_URL = 'http://localhost:8081/api/usuarios/';
const TODAY = new Date().toISOString().slice(0, 10);
// Componente FormularioRegistro que maneja el registro de nuevos usuarios
export function FormularioRegistro() {
    const [form, setForm] = useState({
        nombre: '', apellido: '', rut: '', correo: '', confirmarCorreo: '', telefono: '', fechaNacimiento: '', pass: '', calle: '', region: '', comuna: '', acepta: false
    });
    const [showPassword, setShowPassword] = useState(false);
    const [comunas, setComunas] = useState([]);
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
// Hook para inicializar cualquier cosa si es necesario
    useEffect(() => {
        // nada a inicializar en este hook por ahora
    }, []);
// Función para validar todo el formulario
    function validate() {
        const e = {};

        // Nombre
        if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,50}$/.test(form.nombre.trim())) {
            e.nombre = 'El nombre debe tener al menos 3 letras y no contener números.';
        }

        // Apellido
        if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,100}$/.test(form.apellido.trim())) {
            e.apellido = 'El Apellido debe tener al menos 3 letras y no contener números.';
        }

        // RUT
        if (!/^([0-9]{1,2}\.[0-9]{3}\.[0-9]{3}-[\dkK]|[0-9]{7,9}-[\dkK])$/.test(form.rut.trim())) {
            e.rut = 'El RUT debe tener el formato correcto (ej: 11.111.111-1) seguidos de guion y dígito verificador.';
        }

        // Teléfono (acepta +569XXXXXXXX o 9 dígitos locales)
        if (!/^(?:\+569\d{8}|\d{9})$/.test(form.telefono.trim())) {
            e.telefono = 'El teléfono debe tener el formato +56912345678 o 912345678 (9 dígitos).';
        }

        // Correo
        if (!/^[a-zA-Z0-9._%+-]{1,64}@(duocuc\.cl|profesor\.duoc\.cl|gmail\.com|levelup\.cl)$/.test(form.correo.trim())) {
            e.correo = 'Ingrese un correo válido con máximo 64 caracteres antes del @ y dominio @duocuc.cl, @profesor.duoc.cl, @gmail.com o @levelup.cl.';
        }
        if (form.correo.trim() !== form.confirmarCorreo.trim()) {
            e.confirmarCorreo = 'Los correos no coinciden.';
        }

        // Fecha de nacimiento (mayor de 18)
        if (!form.fechaNacimiento) {
            e.fechaNacimiento = 'Por favor, ingrese su fecha de nacimiento.';
        } else {
            const hoy = new Date();
            const nacimiento = new Date(form.fechaNacimiento);
            let edad = hoy.getFullYear() - nacimiento.getFullYear();
            const mes = hoy.getMonth() - nacimiento.getMonth();
            if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
            if (edad < 18) e.fechaNacimiento = 'Debe ser mayor de 18 años para registrarse.';
        }

        // Contraseña
        if (!/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,100}$/.test(form.pass)) {
            e.pass = 'La contraseña debe tener al menos 8 caracteres, incluyendo una mayúscula, una minúscula, un número y un carácter especial.';
        }

        // Dirección
        const valorCalle = form.calle.trim();
        const tieneLetras = /[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(valorCalle);
        const tieneNumero = /[0-9]/.test(valorCalle);
        if (!tieneLetras && !tieneNumero) {
            e.calle = 'La dirección debe contener letras y un número.';
        } else if (!tieneLetras) {
            e.calle = 'La dirección debe contener al menos letras.';
        } else if (!tieneNumero) {
            e.calle = 'La dirección debe contener al menos un número.';
        } else if (valorCalle.length > 300) {
            e.calle = 'La dirección no puede exceder los 300 caracteres.';
        }

        // Región / Comuna / Términos
        if (!form.region) e.region = 'Seleccione una región.';
        if (!form.comuna) e.comuna = 'Seleccione una comuna.';
        if (!form.acepta) e.acepta = 'Debe aceptar los términos para continuar.';

        setErrors(e);
        return Object.keys(e).length === 0;
    }
    // Función para manejar el cambio de región
    function handleRegionChange(region) {
        setForm(f => ({ ...f, region, comuna: '' }));
        const lista = regionesYComunas[region] || [];
        setComunas(lista);
        // validate region immediately
        if (region && region.trim() !== '') {
            setErrors(prev => { const p = { ...prev }; delete p.region; return p; });
        } else {
            setErrors(prev => ({ ...prev, region: 'Seleccione una región.' }));
        }
    }

    // Función para establecer errores específicos por campo
    const setErrorField = (field, msg) => {
        setErrors(prev => {
            const next = { ...prev };
            if (msg) next[field] = msg;
            else delete next[field];
            return next;
        });
    };

    // Validadores por campo para feedback en tiempo real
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
        if (regexCorreo.test(v.trim())) setErrorField('correo');
        else setErrorField('correo', 'Ingrese un correo válido con máximo 64 caracteres antes del @ y dominio @duocuc.cl, @profesor.duoc.cl, @gmail.com o @levelup.cl.');
        // Validar confirmar correo 
        if (form.confirmarCorreo && form.confirmarCorreo.trim() !== '') {
            if (v.trim() === form.confirmarCorreo.trim()) setErrorField('confirmarCorreo');
            else setErrorField('confirmarCorreo', 'Los correos no coinciden.');
        }
    };
    const validateConfirmarCorreoValue = (v) => {
        if (form.correo.trim() === v.trim()) setErrorField('confirmarCorreo');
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
        if (/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,100}$/.test(v.trim())) setErrorField('pass');
        else setErrorField('pass', 'La contraseña debe tener al menos 8 caracteres, incluyendo una mayúscula, una minúscula, un número y un carácter especial.');
    };
    const validateCalleValue = (v) => {
        const valor = v.trim();
        const tieneLetras = /[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(valor);
        const tieneNumero = /[0-9]/.test(valor);
        if (!tieneLetras && !tieneNumero) setErrorField('calle', 'La dirección debe contener letras y un número.');
        else if (!tieneLetras) setErrorField('calle', 'La dirección debe contener al menos letras.');
        else if (!tieneNumero) setErrorField('calle', 'La dirección debe contener al menos un número.');
        else if (valor.length > 300) setErrorField('calle', 'La dirección no puede exceder los 300 caracteres.');
        else setErrorField('calle');
    };
    const validateComunaValue = (v) => {
        if (v && v.trim() !== '') setErrorField('comuna');
        else setErrorField('comuna', 'Seleccione una comuna.');
    };
    const validateTerminosValue = (v) => {
        if (v) setErrorField('acepta');
        else setErrorField('acepta', 'Debe aceptar los términos para continuar.');
    };

    // Helper para GET de usuarios existentes
    async function checkUsuarios() {
        try {
            const res = await fetch(CHECK_URL, { method: 'GET', headers: { 'Content-Type': 'application/json' } });
            if (!res.ok) {
                const errJson = await res.json().catch(() => null);
                return { ok: false, message: errJson?.message || `Error del servidor (${res.status})` };
            }
            const usuarios = await res.json().catch(() => null);
            if (!Array.isArray(usuarios)) return { ok: false, message: 'Respuesta inesperada del servidor.' };
            return { ok: true, data: usuarios };
        } catch (err) {
            return { ok: false, message: 'Error de conexión con el servidor.' };
        }
    }

    // funcion para POST de registro para que el usuario sea creado
    async function postRegistro(payload) {
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) {
                const errJson = await res.json().catch(() => null);
                return { ok: false, status: res.status, message: errJson?.message || `Error servidor (${res.status})` };
            }
            const data = await res.json().catch(() => null);
            return { ok: true, status: res.status, data };
        } catch (err) {
            return { ok: false, message: 'Error de conexión con el servidor.' };
        }
    }
    
    // Funcion para manejar el envío del formulario
    async function handleSubmit(ev) {
        ev.preventDefault();
        setErrors({});
        if (!validate()) return;
        setSubmitting(true);

        // En lugar de obtener la lista completa de usuarios (endpoint protegido),
        // enviamos directamente la petición de registro y dejamos que el backend
        // indique si el correo ya existe (evita llamadas GET protegidas que devuelven 403).
        // NOTE: removed password uniqueness check — multiple users may have the same password.
        // Construir payload para la API que sirve para crear el cliente
        const payload = {
            nombre: form.nombre,
            apellido: form.apellido,
            rut: form.rut,
            correoUsuario: form.correo,
            contrasena: form.pass,
            telefono: form.telefono,
            fechaNacimiento: form.fechaNacimiento,
            direccion: form.calle,
            region: form.region,
            comuna: form.comuna,
            aceptaTerminos: !!form.acepta,
            activo: true,
            rol: 'CLIENTE'
        };
        // Enviar solicitud a la API
        const post = await postRegistro(payload);
        if (!post.ok) {
            // If backend indicates duplicate (403 or 409), show friendly message in the email field
            if (post.status === 403 || post.status === 409) {
                setErrors({ correo: 'Correo no válido o no disponible' });
            } else {
                setErrors({ submit: post.message || 'Error al crear usuario' });
            }
            setSubmitting(false);
            return;
        }
        // Registro exitoso
        setSuccess(true);
        setForm({ nombre: '', apellido: '', rut: '', correo: '', confirmarCorreo: '', telefono: '', fechaNacimiento: '', pass: '', calle: '', region: '', comuna: '', acepta: false });
        setComunas([]);
        setErrors({});
        setTimeout(() => setSuccess(false), 3000);
        setSubmitting(false);
    }
    // Render del formulario
    return (
        <div className="d-flex justify-content-center align-items-center page-wrapper">
            <div className="card shadow-lg p-4 form-card">
                <h3 className="text-center my-4 form-title">Registro de Usuario</h3>

                <form id="registroForm" onSubmit={handleSubmit} noValidate>
                    <div className="row">

                        <div className="col-md-6 mb-3">
                            <label htmlFor="nom" className="form-label etiqueta-formato">Nombre: </label>
                            <input id="nom" className={`form-control input-formato ${errors.nombre ? 'is-invalid' : form.nombre ? 'is-valid' : ''}`} value={form.nombre} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, nombre: v })); validateNombreValue(v); }} placeholder="Ej: Nombre" required />
                            <div className="invalid-feedback">{errors.nombre}</div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label htmlFor="ape" className="form-label etiqueta-formato">Apellido: </label>
                            <input id="ape" className={`form-control input-formato ${errors.apellido ? 'is-invalid' : form.apellido ? 'is-valid' : ''}`} value={form.apellido} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, apellido: v })); validateApellidoValue(v); }} placeholder="Ej: Apellido" required />
                            <div className="invalid-feedback">{errors.apellido}</div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label htmlFor="rut" className="form-label etiqueta-formato">RUT:</label>
                            <input id="rut" className={`form-control input-formato ${errors.rut ? 'is-invalid' : form.rut ? 'is-valid' : ''}`} value={form.rut} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, rut: v })); validateRutValue(v); }} placeholder="Ej: 11.111.111-1" required />
                            <div className="invalid-feedback">{errors.rut}</div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label htmlFor="telefono" className="form-label etiqueta-formato">Teléfono: </label>
                            <input id="telefono" className={`form-control input-formato ${errors.telefono ? 'is-invalid' : form.telefono ? 'is-valid' : ''}`} value={form.telefono} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, telefono: v })); validateTelefonoValue(v); }} placeholder="Ej: +56912345678" required />
                            <div className="invalid-feedback">{errors.telefono}</div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label htmlFor="correo" className="form-label etiqueta-formato">Correo de usuario: </label>
                            <input id="correo" type="email" className={`form-control input-formato ${errors.correo ? 'is-invalid' : form.correo ? 'is-valid' : ''}`} value={form.correo} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, correo: v })); validateCorreoValue(v); }} placeholder="Ej: Level@up.cl" required />
                            <div className="invalid-feedback">{errors.correo}</div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label htmlFor="confirmarCorreo" className="form-label etiqueta-formato">Confirmar correo: </label>
                            <input id="confirmarCorreo" type="email" className={`form-control input-formato ${errors.confirmarCorreo ? 'is-invalid' : form.confirmarCorreo ? 'is-valid' : ''}`} value={form.confirmarCorreo} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, confirmarCorreo: v })); validateConfirmarCorreoValue(v); }} placeholder="Ej: Level@up.cl" required />
                            <div className="invalid-feedback">{errors.confirmarCorreo}</div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label htmlFor="pass" className="form-label etiqueta-formato">Contraseña: </label>
                            <div className="input-with-icons">
                                <input id="pass" type={showPassword ? 'text' : 'password'} className={`form-control input-formato ${errors.pass ? 'is-invalid' : form.pass ? 'is-valid' : ''}`} value={form.pass} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, pass: v })); validatePassValue(v); }} placeholder="********" required />
                                <i
                                    role="button"
                                    tabIndex={0}
                                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                    className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} toggle-pass`}
                                    onClick={() => setShowPassword(s => !s)}
                                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setShowPassword(s => !s); } }}
                                />
                            </div>
                            <div className="invalid-feedback">{errors.pass}</div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label htmlFor="fechaNacimiento" className="form-label etiqueta-formato">Fecha de nacimiento: </label>
                            <input id="fechaNacimiento" type="date" min="1940-01-01" max={TODAY} className={`form-control input-formato ${errors.fechaNacimiento ? 'is-invalid' : form.fechaNacimiento ? 'is-valid' : ''}`} value={form.fechaNacimiento} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, fechaNacimiento: v })); validateFechaNacimientoValue(v); }} required />
                            <div className="invalid-feedback">{errors.fechaNacimiento}</div>
                        </div>

                        <div id="region-comuna" className="row mb-3 w-100">
                            <label htmlFor="region-comuna" className="form-label etiqueta-formato w-100">Seleccione su Región y Comuna</label>

                            <div className="col-md-6 mb-3">
                                <label htmlFor="regionSelect">Región:</label>
                                <select id="regionSelect" className={`form-control etiqueta-formato ${errors.region ? 'is-invalid' : form.region ? 'is-valid' : ''}`} value={form.region} onChange={e => handleRegionChange(e.target.value)} required>
                                    <option value="" disabled>Región</option>
                                    {Object.keys(regionesYComunas).map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                                <div className="invalid-feedback">{errors.region}</div>
                            </div>

                            <div className="col-md-6 mb-3">
                                <label htmlFor="comunaSelect">Comuna:</label>
                                <select id="comunaSelect" className={`form-control etiqueta-formato ${errors.comuna ? 'is-invalid' : form.comuna ? 'is-valid' : ''}`} value={form.comuna} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, comuna: v })); validateComunaValue(v); }} required disabled={comunas.length === 0}>
                                    <option value="" disabled>Comuna</option>
                                    {comunas.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                                <div className="invalid-feedback">{errors.comuna}</div>
                            </div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label htmlFor="calle" className="form-label etiqueta-formato">Dirección: </label>
                            <input id="calle" className={`form-control input-formato ${errors.calle ? 'is-invalid' : form.calle ? 'is-valid' : ''}`} value={form.calle} onChange={e => { const v = e.target.value; setForm(f => ({ ...f, calle: v })); validateCalleValue(v); }} placeholder="Ej: Calle #1234" required />
                            <div className="invalid-feedback">{errors.calle}</div>
                        </div>

                        <div className="row mb-3 w-100">
                            <label className="form-label etiqueta-formato w-100">Términos y condiciones de servicio:</label>
                            <div className="border rounded p-3 textoTerminos-condiciones fun-term-condi">
                                <p className="mb-0">
                                    Al registrarte aceptas los términos de servicio, la responsabilidad de uso, la imposibilidad de acceso, errores en el sistema,
                                    interrupciones del servicio, pérdida de datos, virus, fallas de comunicación o cualquier otra situación similar. Recuerda que debes ser
                                    mayor de 18 años para poder registrarte. Al utilizar nuestros servicios, aceptas que la información que proporciones sea veraz, completa
                                    y actualizada. Eres responsable de cualquier acción realizada bajo tu cuenta y de la seguridad de tus credenciales. La plataforma se reserva
                                    el derecho de suspender, limitar o cancelar el acceso a cualquier usuario que incumpla estos términos o que realice actividades fraudulentas,
                                    ilegales o que afecten a otros usuarios o al funcionamiento de la plataforma.
                                </p>
                            </div>
                        </div>

                        <div className="row mb-3 w-100">
                            <div className="col-12">
                                <div className="form-check caja">
                                    <input id="acepta" type="checkbox" className={`form-check-input ${errors.acepta ? 'is-invalid' : form.acepta ? 'is-valid' : ''}`} checked={form.acepta} onChange={e => { const v = e.target.checked; setForm(f => ({ ...f, acepta: v })); validateTerminosValue(v); }} value="si" required />
                                    <label htmlFor="acepta" className="form-check-label etiqueta-formato ms-2">Acepta las condiciones</label>
                                    <div className="invalid-feedback">{errors.acepta}</div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {errors.submit && <div className="alert alert-danger" id="alertaError">{errors.submit}</div>}
                    <div id="alertaExito" className="alert alert-success mt-3 text-center" style={{ display: success ? 'block' : 'none' }} role="status">✅ Registro exitoso. ¡Bienvenido!</div>

                    <div className="text-center mt-4">
                        <button type="submit" className="btn btn-electric-blue me-2" disabled={submitting}>{submitting ? 'Registrando...' : 'Registrar Usuario'}</button>
                        <button type="button" className="btn btn-electric-blue" onClick={() => { setForm({ nombre: '', apellido: '', rut: '', correo: '', confirmarCorreo: '', telefono: '', fechaNacimiento: '', pass: '', calle: '', region: '', comuna: '', acepta: false }); setComunas([]); setErrors({}); }}>Limpiar</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
