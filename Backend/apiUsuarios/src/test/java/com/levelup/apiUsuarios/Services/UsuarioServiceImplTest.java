package com.levelup.apiUsuarios.Services;

import com.levelup.apiUsuarios.entities.Rol;
import com.levelup.apiUsuarios.entities.Usuario;
import com.levelup.apiUsuarios.repositories.UsuarioRepository;
import com.levelup.apiUsuarios.services.UsuarioServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class UsuarioServiceImplTest {

	@Mock
	private UsuarioRepository usuarioRepository;

	@Mock
	private PasswordEncoder passwordEncoder;

	@InjectMocks
	private UsuarioServiceImpl usuarioService;

	private Usuario sampleUser;
    
    //Inicializar un usuario de ejemplo antes de cada prueba
	@BeforeEach
	void setUp() {
		sampleUser = new Usuario();
		sampleUser.setId(1L);
		sampleUser.setNombre("Test");
		sampleUser.setApellido("User");
		sampleUser.setRut("11.111.111-1");
		sampleUser.setCorreoUsuario("test@example.com");
		sampleUser.setTelefono("912345678");
		sampleUser.setFechaNacimiento(LocalDate.of(1990,1,1));
		sampleUser.setDireccion("Calle 1");
		sampleUser.setRegion("Metropolitana de Santiago");
		sampleUser.setComuna("Santiago");
		sampleUser.setAceptaTerminos(true);
		sampleUser.setActivo(true);
		sampleUser.setRol(Rol.CLIENTE);
	}

    //Test que comprueba la autenticación exitosa y que la contraseña no se expone
	@Test
	void autenticar_success_returnsSafeUserWithoutPassword() {
		// arrange
		sampleUser.setContrasena("$2a$existinghash");
		when(usuarioRepository.findByCorreoUsuario("test@example.com")).thenReturn(Optional.of(sampleUser));
		when(passwordEncoder.matches("plainPass", sampleUser.getContrasena())).thenReturn(true);

		// act
		Usuario safe = usuarioService.autenticar("test@example.com", "plainPass");

		// assert
		assertNotNull(safe);
		assertEquals(sampleUser.getId(), safe.getId());
		assertEquals(sampleUser.getNombre(), safe.getNombre());
		// el servicio devuelve una copia 'safe' sin contraseña
		assertNull(safe.getContrasena(), "La contraseña no debe exponerse en la respuesta");
	}


    //Test que comprueba que la contraseña se encripta al crear un nuevo cliente
	@Test
	void crearCliente_hashesPasswordAndSaves() {
		// arrange
		Usuario nuevo = new Usuario();
		nuevo.setCorreoUsuario("nuevo@test.com");
		nuevo.setContrasena("Plain1!");
		when(usuarioRepository.existsByCorreoUsuario("nuevo@test.com")).thenReturn(false);
		when(passwordEncoder.encode("Plain1!")).thenReturn("$2a$encoded");
		when(usuarioRepository.save(any(Usuario.class))).thenAnswer(inv -> {
			Usuario u = inv.getArgument(0);
			u.setId(42L);
			return u;
		});

		// act
		Usuario creado = usuarioService.crearCliente(nuevo);

		// assert
		assertNotNull(creado);
		assertEquals(42L, creado.getId());
		// verificar que la contraseña fue hasheada antes de guardar
		ArgumentCaptor<Usuario> captor = ArgumentCaptor.forClass(Usuario.class);
		verify(usuarioRepository).save(captor.capture());
		Usuario guardado = captor.getValue();
		assertNotNull(guardado.getContrasena());
		assertTrue(guardado.getContrasena().startsWith("$2a$") || guardado.getContrasena().startsWith("$2b$") || guardado.getContrasena().startsWith("$2y$") || guardado.getContrasena().equals("$2a$encoded"));
	}

    //Test que comprueba que la contraseña se encripta al guardar un usuario nuevo y al modificar uno existente
	@Test
	void guardarUsuario_encodesPasswordWhenNotBCrypt() {
		// arrange
		Usuario u = new Usuario();
		u.setCorreoUsuario("save@test.com");
		u.setContrasena("plainSave");
		when(passwordEncoder.encode("plainSave")).thenReturn("$2a$savehash");
		when(usuarioRepository.save(any(Usuario.class))).thenAnswer(inv -> inv.getArgument(0));

		// act
		Usuario result = usuarioService.guardarUsuario(u);

		// assert
		verify(passwordEncoder).encode("plainSave");
		assertEquals("$2a$savehash", result.getContrasena());
	}

    //test que comprueba que la contraseña se encripta al modificar un usuario existente
	@Test
	void modificarUsuario_updatesPasswordWhenProvidedAndEncodes() {
		// arrange
		Usuario existente = new Usuario();
		existente.setId(7L);
		existente.setContrasena("$2a$oldhash");
		when(usuarioRepository.findById(7L)).thenReturn(Optional.of(existente));
		when(passwordEncoder.encode("NewPass1!")).thenReturn("$2a$newhash");
		when(usuarioRepository.save(any(Usuario.class))).thenAnswer(inv -> inv.getArgument(0));

		Usuario actualizado = new Usuario();
		actualizado.setContrasena("NewPass1!");

		// act
		Usuario out = usuarioService.modificarUsuario(7L, actualizado);

		// assert
		verify(passwordEncoder).encode("NewPass1!");
		assertEquals("$2a$newhash", out.getContrasena());
	}

}
