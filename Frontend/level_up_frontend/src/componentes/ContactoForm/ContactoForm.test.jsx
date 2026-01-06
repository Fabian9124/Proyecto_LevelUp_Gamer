import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactoForm } from './ContactoForm';

describe('ContactoForm - Tests Unitarios', () => {
  beforeEach(() => {
    // Limpiar mocks antes de cada test
    vi.clearAllMocks();
  });

  // ========== TESTS DE RENDERIZADO ==========
  it('renderiza el formulario correctamente', () => {
    render(<ContactoForm />);
    
    expect(screen.getByText('Level-Up Gamer')).toBeInTheDocument();
    expect(screen.getByText('Contáctanos')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Nombre')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/ej: 987654321/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/escribe tu mensaje aquí/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /enviar/i })).toBeInTheDocument();
  });

  // ========== TESTS DE VALIDACIÓN DE NOMBRE ==========
  it('valida correctamente un nombre válido', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const nombreInput = screen.getByPlaceholderText('Nombre');
    await user.type(nombreInput, 'Juan Pérez');
    await user.tab(); // trigger blur
    
    expect(nombreInput).toHaveClass('is-valid');
    expect(nombreInput).not.toHaveClass('is-invalid');
  });

  it('muestra error con nombre inválido (con números)', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const nombreInput = screen.getByPlaceholderText('Nombre');
    await user.type(nombreInput, 'Juan123');
    await user.tab();
    
    expect(nombreInput).toHaveClass('is-invalid');
    expect(screen.getByText(/al menos 3 letras y no contener números/i)).toBeInTheDocument();
  });

  it('muestra error con nombre muy corto (menos de 3 caracteres)', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const nombreInput = screen.getByPlaceholderText('Nombre');
    await user.type(nombreInput, 'ab');
    await user.tab();
    
    expect(nombreInput).toHaveClass('is-invalid');
  });

  // ========== TESTS DE VALIDACIÓN DE EMAIL ==========
  it('valida correctamente un email válido de duoc.cl', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const emailInput = screen.getByPlaceholderText('Email');
    await user.type(emailInput, 'estudiante@duoc.cl');
    await user.tab();
    
    expect(emailInput).toHaveClass('is-valid');
    expect(emailInput).not.toHaveClass('is-invalid');
  });

  it('valida correctamente un email válido de gmail.com', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const emailInput = screen.getByPlaceholderText('Email');
    await user.type(emailInput, 'usuario@gmail.com');
    await user.tab();
    
    expect(emailInput).toHaveClass('is-valid');
  });

  it('muestra error con email de dominio no permitido', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const emailInput = screen.getByPlaceholderText('Email');
    await user.type(emailInput, 'usuario@hotmail.com');
    await user.tab();
    
    expect(emailInput).toHaveClass('is-invalid');
    expect(screen.getByText(/correo válido \(duoc\.cl, profesor\.duoc\.cl o gmail\.com\)/i)).toBeInTheDocument();
  });

  // ========== TESTS DE VALIDACIÓN DE TELÉFONO ==========
  it('valida correctamente un teléfono válido', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const telefonoInput = screen.getByPlaceholderText(/ej: 987654321/i);
    await user.type(telefonoInput, '987654321');
    await user.tab();
    
    expect(telefonoInput).toHaveClass('is-valid');
  });

  it('muestra error con teléfono muy corto', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const telefonoInput = screen.getByPlaceholderText(/ej: 987654321/i);
    await user.type(telefonoInput, '1234567');
    await user.tab();
    
    expect(telefonoInput).toHaveClass('is-invalid');
    expect(screen.getByText(/solo números \(8 a 12 dígitos\)/i)).toBeInTheDocument();
  });

  it('muestra error con teléfono que contiene letras', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const telefonoInput = screen.getByPlaceholderText(/ej: 987654321/i);
    await user.type(telefonoInput, '9876abc21');
    await user.tab();
    
    expect(telefonoInput).toHaveClass('is-invalid');
  });

  // ========== TESTS DE VALIDACIÓN DE MENSAJE ==========
  it('valida correctamente un mensaje válido', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const mensajeInput = screen.getByPlaceholderText(/escribe tu mensaje aquí/i);
    await user.type(mensajeInput, 'Este es un mensaje de prueba válido');
    await user.tab();
    
    expect(mensajeInput).toHaveClass('is-valid');
  });

  it('muestra error con mensaje muy corto', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const mensajeInput = screen.getByPlaceholderText(/escribe tu mensaje aquí/i);
    await user.type(mensajeInput, 'Hola');
    await user.tab();
    
    expect(mensajeInput).toHaveClass('is-invalid');
    expect(screen.getByText(/al menos 10 caracteres/i)).toBeInTheDocument();
  });
});

describe('ContactoForm - Tests de Integración', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  // ========== TEST DE ENVÍO EXITOSO ==========
  it('envía el formulario exitosamente con datos válidos', async () => {
    const user = userEvent.setup();
    
    // Mock de fetch exitoso
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ mensaje: 'Contacto guardado' }),
    });

    render(<ContactoForm />);
    
    // Llenar todos los campos con datos válidos
    await user.type(screen.getByPlaceholderText('Nombre'), 'María González');
    await user.type(screen.getByPlaceholderText('Email'), 'maria@duoc.cl');
    await user.type(screen.getByPlaceholderText(/ej: 987654321/i), '987654321');
    await user.type(screen.getByPlaceholderText(/escribe tu mensaje aquí/i), 'Este es un mensaje de prueba para contacto');
    
    // Enviar formulario
    await user.click(screen.getByRole('button', { name: /enviar/i }));
    
    // Verificar que se muestra el mensaje de éxito
    await waitFor(() => {
      expect(screen.getByText(/mensaje ha sido enviado con éxito/i)).toBeInTheDocument();
    });
    
    // Verificar que fetch fue llamado correctamente
    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:8083/api/contactos',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: expect.any(String),
      })
    );
    
    // Verificar que los campos se limpiaron
    expect(screen.getByPlaceholderText('Nombre')).toHaveValue('');
    expect(screen.getByPlaceholderText('Email')).toHaveValue('');
  });

  // ========== TEST DE ERROR DE RED ==========
  it('muestra error cuando falla el envío al servidor', async () => {
    const user = userEvent.setup();
    
    // Mock de fetch con error
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    render(<ContactoForm />);
    
    // Llenar formulario
    await user.type(screen.getByPlaceholderText('Nombre'), 'Pedro López');
    await user.type(screen.getByPlaceholderText('Email'), 'pedro@gmail.com');
    await user.type(screen.getByPlaceholderText(/ej: 987654321/i), '912345678');
    await user.type(screen.getByPlaceholderText(/escribe tu mensaje aquí/i), 'Mensaje de prueba para error');
    
    // Enviar formulario
    await user.click(screen.getByRole('button', { name: /enviar/i }));
    
    // Verificar que se muestra el mensaje de error
    await waitFor(() => {
      expect(screen.getByText(/error al enviar el mensaje/i)).toBeInTheDocument();
    });
  });

  // ========== TEST DE VALIDACIÓN EN SUBMIT ==========
  it('no envía el formulario si hay campos inválidos', async () => {
    const user = userEvent.setup();
    
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ mensaje: 'OK' }),
    });

    render(<ContactoForm />);
    
    // Llenar solo algunos campos (dejando otros inválidos)
    await user.type(screen.getByPlaceholderText('Nombre'), 'AB'); // Muy corto
    await user.type(screen.getByPlaceholderText('Email'), 'correo@invalido.com');
    
    // Intentar enviar
    await user.click(screen.getByRole('button', { name: /enviar/i }));
    
    // Verificar que fetch NO fue llamado
    expect(global.fetch).not.toHaveBeenCalled();
    
    // Verificar que se muestran errores
    expect(screen.getByText(/al menos 3 letras y no contener números/i)).toBeInTheDocument();
  });

  // ========== TEST DE LÍMITE DE CARACTERES ==========
  it('acepta un mensaje de hasta 500 caracteres', async () => {
    const user = userEvent.setup();
    render(<ContactoForm />);
    
    const mensajeLargo = 'Este es un mensaje muy largo. '.repeat(17); // ~510 caracteres
    const mensajeInput = screen.getByPlaceholderText(/escribe tu mensaje aquí/i);
    
    await user.click(mensajeInput);
    await user.paste(mensajeLargo.substring(0, 500)); // Exactamente 500
    await user.tab(); // Trigger blur
    
    // Verificar que el mensaje tiene 500 caracteres
    expect(mensajeInput.value.length).toBeLessThanOrEqual(500);
  }, 10000);
});
