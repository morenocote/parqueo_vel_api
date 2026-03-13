CREATE TABLE estados( 
  estado VARCHAR(255) NOT NULL,
  PRIMARY KEY(estado)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE usuarios(
  id VARCHAR(255) NOT NULL,
	nombre VARCHAR(255) NOT NULL,
	telefono VARCHAR(10) NOT NULL UNIQUE,
	email VARCHAR(255) NOT NULL UNIQUE,
  pass VARCHAR(255) NOT NULL,
	estado VARCHAR(255) NOT NULL, 
  fecha_registro VARCHAR(255) NOT NULL,
	PRIMARY KEY(id), 
  FOREIGN KEY(estado) REFERENCES estados(estado)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE tokenMsn(
  id VARCHAR(255) NOT NULL,
  usuario VARCHAR(255) NOT NULL,
  token VARCHAR(255) NOT NULL,
  PRIMARY KEY (id),
  FOREIGN KEY(usuario) REFERENCES usuarios(id)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE parqueo_parqueaderos (
  id VARCHAR(255) NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  capacidad VARCHAR(255) NOT NULL,
  latitud VARCHAR(255) NOT NULL,
  longitud VARCHAR(255) NOT NULL,
  direccion VARCHAR(255) NOT NULL,
  ciudad VARCHAR(255) NOT NULL,
  distancia_mts INT NOT NULL,
  duracion_reserva_min INT NOT NULL,
  estado VARCHAR(255) NOT NULL,
  PRIMARY KEY(id),
  FOREIGN KEY(estado) REFERENCES estados(estado)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE parqueo_horarios (
  id VARCHAR(255) NOT NULL,
  parqueadero VARCHAR(255) NOT NULL,
  hor_mon VARCHAR(255) NOT NULL,
  hor_tue VARCHAR(255) NOT NULL,
  hor_wed VARCHAR(255) NOT NULL,
  hor_thu VARCHAR(255) NOT NULL,
  hor_fri VARCHAR(255) NOT NULL,
  hor_sat VARCHAR(255) NOT NULL,
  hor_sun VARCHAR(255) NOT NULL,
  PRIMARY KEY(id),
  FOREIGN KEY(parqueadero) REFERENCES parqueo_parqueaderos(id)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE parqueo_lugar (
  id VARCHAR(255) NOT NULL,
  numero VARCHAR(255) NOT NULL,
  parqueadero VARCHAR(255) NOT NULL,
  bluetooth VARCHAR(255) NOT NULL,
  qr VARCHAR(255) NOT NULL,
  clave VARCHAR(255) NOT NULL,
  voltaje VARCHAR(255) NOT NULL,
  estado VARCHAR(255) NOT NULL,
  PRIMARY KEY(id),
  FOREIGN KEY(estado) REFERENCES estados(estado)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE tipo_vehiculos (
  id VARCHAR(255) NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  estado VARCHAR(255) NOT NULL,
  PRIMARY KEY(id)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE vehiculos (
  id VARCHAR(255) NOT NULL,
  usuario VARCHAR(255) NOT NULL,
  tipo VARCHAR(255) NOT NULL,
  marca VARCHAR(255) NOT NULL,
  modelo VARCHAR(255) NOT NULL,
  cilindraje VARCHAR(255) NOT NULL,
  color VARCHAR(255) NOT NULL,
  placa VARCHAR(255) NOT NULL,
  fecha_registro VARCHAR(255) NOT NULL,
  estado VARCHAR(255) NOT NULL, // estado del vehículo SELECCIONADO, ACTIVO, INACTIVO
  PRIMARY KEY(id),
  FOREIGN KEY(usuario) REFERENCES usuarios(id),
  FOREIGN KEY(tipo) REFERENCES tipo_vehiculos(id),
  FOREIGN KEY(estado) REFERENCES estados(estado)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE parqueo_renta (
  id VARCHAR(255) NOT NULL,
  usuario VARCHAR(255) NOT NULL,
  parqueadero VARCHAR(255) NOT NULL,
  lugar_parqueo VARCHAR(255) NOT NULL,
  vehiculo VARCHAR(255) NOT NULL,
  fecha VARCHAR(255) NOT NULL,
  inicio VARCHAR(255) NOT NULL,
  fin VARCHAR(255) NOT NULL,
  duracion VARCHAR(255) NOT NULL,
  dispositivo VARCHAR(255) NOT NULL,
  estado VARCHAR(255) NOT NULL,
  PRIMARY KEY(id),
  FOREIGN KEY(estado) REFERENCES estados(estado),
  FOREIGN KEY(usuario) REFERENCES usuarios(id),
  FOREIGN KEY(parqueadero) REFERENCES parqueo_parqueaderos(id),
  FOREIGN KEY(lugar_parqueo) REFERENCES parqueo_lugar(id),
  FOREIGN KEY(vehiculo) REFERENCES vehiculos(id)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE parqueo_comentarios (
  id VARCHAR(255) NOT NULL,
  usuario VARCHAR(255) NOT NULL,
  renta_parqueo VARCHAR(255) NOT NULL,
  comentario VARCHAR(255) NOT NULL,
  calificacion VARCHAR(255) NOT NULL
  PRIMARY KEY(id), 
  FOREIGN KEY(usuario) REFERENCES usuarios(id),
  FOREIGN KEY(renta_parqueo) REFERENCES parqueo_renta(id)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE parqueo_reservas (
  id VARCHAR(255) NOT NULL,
  usuario VARCHAR(255) NOT NULL,
  parqueadero VARCHAR(255) NOT NULL,
  lugar_parqueo VARCHAR(255) NOT NULL,
  fecha VARCHAR(255) NOT NULL,
  hora_inicio VARCHAR(255) NOT NULL,
  hora_fin VARCHAR(255) NOT NULL,
  dispositivo VARCHAR(255) NOT NULL,
  estado VARCHAR(255) NOT NULL,
  PRIMARY KEY(id),
  FOREIGN KEY(estado) REFERENCES estados(estado),
  FOREIGN KEY(usuario) REFERENCES usuarios(id),
  FOREIGN KEY(parqueadero) REFERENCES parqueo_parqueaderos(id),
  FOREIGN KEY(lugar_parqueo) REFERENCES parqueo_lugar(id)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE saldos (
  id VARCHAR(255) NOT NULL,
  usuario VARCHAR(255) NOT NULL,
  saldo INT NOT NULL,
  fecha_registro VARCHAR(255) NOT NULL,
  estado VARCHAR(255) NOT NULL,
  PRIMARY KEY(id),
  FOREIGN KEY(usuario) REFERENCES usuarios(id),
  FOREIGN KEY(estado) REFERENCES estados(estado)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;





