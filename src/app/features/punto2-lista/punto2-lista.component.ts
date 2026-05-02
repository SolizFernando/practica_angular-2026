import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomCurrencyPipe } from '../../custom-pipes/custom-currency/custom-currency.pipe';

// interfaz para definir la estructura de un producto
interface Producto {
  nombre: string;
  descripcion: string;
  imagen: string;
  precioOriginal: number;
  descuentoPorcentaje: number;
  precio: number;
  cantidadDisponible: number;
}

// interfaz para el producto en el carrito
interface ProductoCarrito extends Producto {
  cantidad: number;
}

@Component({
  selector: 'app-punto2-lista',
  standalone: true,
  imports: [CommonModule, CustomCurrencyPipe],
  templateUrl: './punto2-lista.component.html',
  styleUrl: './punto2-lista.component.css'
})
export class Punto2ListaComponent {
  // array del carrito
  arrayCarrito: ProductoCarrito[] = [];

  // método para calcular el total del carrito
  calcularTotal(): number {
    return this.arrayCarrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
  }

  // método para agregar al carrito
  agregarAlCarrito(producto: Producto): void {
    const productoCarrito = this.arrayCarrito.find(item => item.nombre === producto.nombre);
    const productoOriginal = this.productosDestacados.find(item => item.nombre === producto.nombre);
    if (productoOriginal) {
      if (productoCarrito) {
        if (productoCarrito.cantidad < productoOriginal.cantidadDisponible) {
          productoCarrito.cantidad++;
        }
      } else if (productoOriginal.cantidadDisponible > 0) {
        this.arrayCarrito.push({
          ...producto,
          cantidad: 1
        });
      }
    }
  }

  // método para incrementar cantidad
  incrementarCantidad(producto: ProductoCarrito): void {
    const productoCarrito = this.arrayCarrito.find(item => item.nombre === producto.nombre);
    const productoOriginal = this.productosDestacados.find(item => item.nombre === producto.nombre);
    if (productoOriginal) {
      if (productoCarrito) {
        if (productoCarrito.cantidad < productoOriginal.cantidadDisponible) {
          productoCarrito.cantidad++;
        }
      } 
    }  
  }

  // método para decrementar cantidad
  decrementarCantidad(producto: ProductoCarrito): void {
    const productoCarrito = this.arrayCarrito.find(item => item.nombre === producto.nombre);
    if (productoCarrito) {
      if (productoCarrito.cantidad > 1) {
        productoCarrito.cantidad--;
      } else {
        this.eliminarDelCarrito(productoCarrito);
      }
    }
  }

  // método para eliminar del carrito
  eliminarDelCarrito(producto: ProductoCarrito): void {
    const index = this.arrayCarrito.findIndex(item => item.nombre === producto.nombre);
    if (index !== -1) {
      this.arrayCarrito.splice(index, 1);
    }
  }

  // método para realizar la compra
  showPurchaseModal = false;

  realizarCompra(): void {
    this.arrayCarrito.forEach(productoCarrito => {
      const productoOriginal = this.productosDestacados.find(p => p.nombre === productoCarrito.nombre);
      if (productoOriginal) {
        productoOriginal.cantidadDisponible -= productoCarrito.cantidad;
        if (productoOriginal.cantidadDisponible < 0) {
          productoOriginal.cantidadDisponible = 0; 
        }
      }
    });
    this.arrayCarrito = [];
    this.showPurchaseModal = true;
  }

  closePurchaseModal(): void {
    this.showPurchaseModal = false;
  }

  // array de productos destacados
  productosDestacados: Producto[] = [
    {
      nombre: 'Joystick Microsoft Xbox C/ Cable Black',
      descripcion: `Agarres de gatillo texturizados
      Asignación de botones
      Tecnología Bluetooth®
      Cable USB-C®
      Mantén el objetivo
      Disfruta de la comodidad y sensación mejoradas del nuevo Mando inalámbrico Xbox, con un agarre texturizado en los gatillos, botones y funda trasera.
      Botón Compartir
      Captura y comparte contenido sin problemas con el botón Compartir.
      Bluetooth®
      Juega a tus títulos favoritos en Xbox Series X, Xbox Series S, Xbox One, PC Windows, Android e iOS.`,
      imagen: 'assets/img/punto2/productos/joystick-xbox-series-x-s.webp',
      precioOriginal: 139999,
      descuentoPorcentaje: 0,
      precio: 139999,
      cantidadDisponible: 33
    },
    {
      nombre: 'Auricular Microsoft Xbox Wireless',
      descripcion: `Sumérgete en el Juego con los Auriculares Inalámbricos Xbox TLL-00026
      Experiencia de Audio Inigualable
      Experimenta el máximo rendimiento y comodidad con los auriculares inalámbricos Xbox TLL-00026, diseñados para ofrecer una experiencia de audio inigualable mientras juegas. Estos auriculares están optimizados para Xbox Series X|S, Xbox One y dispositivos Windows 10/11, proporcionando una conexión fluida y características avanzadas.

      Características Principales
      Conexión Versátil: Funciona con Xbox Series X|S, Xbox One y dispositivos Windows 10/11. Conéctate vía Bluetooth 5.3 o USB-C para una experiencia sin interrupciones.
      Materiales Premium: Diadema con banda metálica y acolchado de espuma, y almohadillas de cuero de poliuretano para máxima comodidad durante largas sesiones de juego.
      Micrófonos Dobles: Micrófono jirafa plegable con dos micrófonos y un indicador LED que se ilumina cuando están activados, asegurando una comunicación clara y efectiva.
      Altavoces Potentes: Equipados con altavoces de 40 mm con diafragma compuesto de papel e imán de neodimio, ofreciendo una respuesta de frecuencia de 20 Hz a 20 kHz para un sonido rico y detallado.
      Controles Intuitivos: Botones de encendido/apagado y emparejamiento, silencio, dial de equilibrio de audio entre juego y chat en el auricular izquierdo, y dial de volumen en el auricular derecho.
      Batería de Larga Duración: Batería interna recargable de litio-ion con hasta 20 horas de autonomía por carga. Carga rápida que proporciona 4 horas de uso en solo 30 minutos y carga completa en aproximadamente 3 horas.
      Sonido Envolvente: Compatible con tecnologías de sonido espacial como Windows Sonic, Dolby Atmos y DTS Headphone:X, sumergiéndote completamente en tus juegos.
      Diseño y Funcionalidad
      Con un diseño ergonómico y un peso de solo 320 g, los auriculares inalámbricos Xbox te ofrecen comodidad sin sacrificar el estilo. Ajusta fácilmente la configuración de ecualizador, aumento de graves, silenciamiento automático, y más con la App Accesorios de Xbox.
      
      ¡Haz de cada partida una experiencia inolvidable con los auriculares inalámbricos Xbox TLL-00026!`,
      imagen: 'assets/img/punto2/productos/earphones-xbox-series-x-s.webp',
      precioOriginal: 259999,
      descuentoPorcentaje: 0,
      precio:  259999,
      cantidadDisponible: 19
    },
    {
      nombre: 'Silla Gamer Trust Gxt 714 Ruya Black',
      descripcion: `GXT 714 RUYA
      Silla gaming cómoda y totalmente ajustable hecha de materiales sostenibles.

      Tu espalda siempre protegida
      Como una buena compañera de equipo, la Ruya te cubre las espaldas, juegues como juegues. Con altura y respaldo completamente ajustables, reposabrazos 3D y función de bloqueo de inclinación, esta silla te garantiza la posición perfecta 24/7.

      La silla del futuro
      Pasa de nivel de estilo y sostenibilidad con la Ruya. Con un diseño elegante y una estructura fabricada en madera sostenible, con certificado FSC®, la Ruya se ha diseñado para durar en más de un sentido.`,
      imagen: 'assets/img/punto2/productos/gaming-chair-trust.webp',
      precioOriginal: 532499,
      descuentoPorcentaje: 40,
      precio: Math.round(532499 * (1 - 40 / 100)),
      cantidadDisponible: 21
    },
    {
      nombre: 'Monitor Gamer Samsung 27" Fhd Ips 75Hz',
      descripcion: `Sumérgete en tus juegos y contenido multimedia con el Monitor Gamer Samsung de 27 pulgadas. Su pantalla IPS ofrece colores vibrantes y ángulos de visión amplios, asegurando imágenes claras y precisas desde cualquier posición. Con resolución Full HD (1920 x 1080 píxeles), disfrutarás de detalles nítidos y una excelente calidad de imagen en cada partida.

      El refresh rate de 75Hz proporciona una experiencia visual más fluida en comparación con los monitores tradicionales de 60Hz, ideal para juegos casuales y competitivos. Además, su diseño moderno y minimalista encaja perfectamente en cualquier setup gamer o de oficina.

      Otras características destacadas:
      Tecnología AMD FreeSync para reducir el desgarro de imagen y mejorar la fluidez.
      Modo Eye Saver y Flicker-Free para cuidar tu vista durante sesiones largas.
      Conectividad versátil, incluyendo entradas HDMI y VGA.

      El Monitor Samsung 27" es una opción excelente para quienes buscan rendimiento, calidad de imagen y un diseño elegante a un precio competitivo.`,
      imagen: 'assets/img/punto2/productos/monitor-gamer-samsung-f27sens.webp',
      precioOriginal: 383999,
      descuentoPorcentaje: 10,
      precio: Math.round(383999 * (1 - 10 / 100)),
      cantidadDisponible: 24
    },
    {
      nombre: 'Notebook Gamer Asus Tuf F15 15.6" Intel I5-12500 16 Gb 512Gb Nvidia Geforce Rtx3050',
      descripcion: `ASUS TUF Gaming F15: Potencia y Rendimiento en tus Manos
      Descubre el ASUS TUF Gaming F15, un portátil diseñado para gamers y profesionales que buscan alto rendimiento y durabilidad. Equipado con Windows 11 Home y una prueba gratuita de Microsoft 365 por un mes, este equipo te ofrece una experiencia de usuario inigualable.

      Potencia Sin Límites
      Procesador: 12ª Gen Intel® Core™ i5-12500H, hasta 4.5 GHz, 12 núcleos
      Gráficos: NVIDIA® GeForce RTX™ 3050, 4GB GDDR6
      Memoria: 16GB DDR4-3200, ampliable hasta 32GB
      Almacenamiento: 512GB PCIe® 3.0 NVMe™ M.2 SSD
      Pantalla Inmersiva
      Tamaño: 15.6 pulgadas, FHD (1920 x 1080)
      Tasa de Refresco: 144Hz
      Tecnología: Adaptive-Sync para una experiencia visual fluida
      Conectividad Avanzada
      LAN: 10/100/1000 Mbps`,
      imagen: 'assets/img/punto2/productos/notebook-gamer-asus-tuf-f15.webp',
      precioOriginal: 2199999,
      descuentoPorcentaje: 0,
      precio: 2199999,
      cantidadDisponible: 6
    },
    {
      nombre: 'Consola Microsoft Xbox Series S Digital 512Gb',
      descripcion: `Xbox Series S
      La Xbox Series S es una consola de videojuegos de la empresa estadounidense Microsoft, lanzada en noviembre de 2020. Es la versión más asequible de las dos consolas de próxima generación de Microsoft, la otra es la Xbox Series X. Aunque no tiene la misma capacidad de procesamiento que la Series X, sigue siendo una consola de alto rendimiento que permite a los jugadores disfrutar de la última tecnología de videojuegos.

      Juegos y retrocompatibilidad
      La Xbox Series S es compatible con todos los juegos de Xbox One, incluidos los títulos de Xbox 360 y la Xbox original que son retrocompatibles. Además, los jugadores pueden disfrutar de los juegos más recientes de Xbox Series X optimizados para la Xbox Series S, con una resolución de hasta 1440p y una velocidad de cuadros de hasta 120 fps. Algunos de los juegos más populares incluyen Assassin's Creed Valhalla, Call of Duty: Warzone, y Fortnite.

      Experiencia de juego mejorada
      La Xbox Series S ofrece una experiencia de juego mejorada en comparación con la Xbox One. La tecnología Quick Resume permite a los jugadores cambiar entre varios juegos de forma rápida y fluida. También cuenta con una latencia ultrabaja, lo que significa que la respuesta de los controles es más rápida y precisa. Además, la Xbox Series S es compatible con la tecnología de trazado de rayos, lo que mejora la calidad de los gráficos y las sombras en los juegos.`,
      imagen: 'assets/img/punto2/productos/video-game-console-xbox-series-s.webp',
      precioOriginal: 899999,
      descuentoPorcentaje: 0,
      precio: 899999,
      cantidadDisponible: 4
    },
    {
      nombre: 'Consola Microsoft Xbox Series X 1Tb',
      descripcion: `Xbox Series X – Potencia de Nueva Generación

      La Xbox Series X es la consola más potente de Microsoft hasta la fecha, diseñada para ofrecer un rendimiento de nivel superior. Lanzada en noviembre de 2020, redefine la experiencia de juego con su hardware de última generación, tiempos de carga ultrarrápidos y una fidelidad gráfica impresionante.

      Equipada con un procesador personalizado basado en la arquitectura Zen 2 y RDNA 2 de AMD, la Series X permite jugar en 4K nativo a hasta 120 cuadros por segundo, con soporte para 8K en determinados contenidos. Su SSD NVMe de 1TB garantiza velocidades de carga casi instantáneas y cambios fluidos entre juegos con la función Quick Resume.

      Además, la Series X incluye:
      Ray Tracing acelerado por hardware para efectos de iluminación y sombras realistas.
      Retrocompatibilidad con miles de juegos de Xbox One, Xbox 360 y la Xbox original.
      Xbox Game Pass y Smart Delivery, para acceder a una enorme biblioteca de juegos siempre optimizados para tu consola.
      Unidad de disco Blu-ray 4K UHD, ideal para quienes buscan tanto juego físico como digital.

      Diseñada para jugadores exigentes, la Xbox Series X ofrece potencia, velocidad y una inmersión total en cada partida.`,
      imagen: 'assets/img/punto2/productos/video-game-console-xbox-series-x.webp',
      precioOriginal: 1399999,
      descuentoPorcentaje: 22,
      precio: Math.round(1399999 * (1 - 22 / 100)),
      cantidadDisponible: 5
    },
    {
      nombre: 'Joystick Sony Ps5 Dualsense White',
      descripcion: `Gatillos adaptativos
      Experimenta la tensión y la fuerza variadas cuando interactúes con los entornos y los equipos del juego. Desde tensar la cuerda de un arco cada vez más hasta pisar los frenos de un automóvil a gran velocidad, siéntete físicamente conectado a tus acciones en la pantalla.


      Respuesta háptica

      Siente la respuesta física a tus acciones en el juego con los accionadores dobles que reemplazan a los tradicionales motores de vibración. En tus manos, estas vibraciones dinámicas pueden simular la sensación de todo, desde los entornos hasta el retroceso de diferentes armas.

      Aporta una estética fresca a tus juegos con el mando inalámbrico DualSense gris camuflaje, con patrones únicos de las icónicas formas de PlayStation.

      Completa el look añadiendo a tu configuración de juego los auriculares inalámbricos PULSE 3D™ con diseño de camuflaje a juego y las cubiertas para la consola PS5*


      Micrófono integrado y conector para auriculares

      Chatea con tus amigos online mediante el micrófono integrado o conectando unos auriculares al conector de 3,5 mm. Desactiva la recepción de voz de manera sencilla en cualquier momento con el botón silenciador dedicado.


      Botón crear

      Captura y transmite tus momentos más increíbles en tus juegos con el botón crear. A partir del éxito del pionero botón SHARE, "crear" les ofrece a los jugadores más formas de producir contenido de juego y transmitir sus aventuras en vivo para el mundo.`,
      imagen: 'assets/img/punto2/productos/joystick-play-station-5.webp',
      precioOriginal: 146999,
      descuentoPorcentaje: 10,
      precio: Math.round(146999 * (1 - 10 / 100)),
      cantidadDisponible: 19
    },
    {
      nombre: 'Smart Tv Philips Led 50" 4K 50Pud7408/77',
      descripcion: `Imagen ultranítida. Visualización dinámica.
      No importa lo que vea, este televisor 4K LED le ofrece una imagen brillante y ultranítida con colores vivos. Además, el televisor es compatible con todos los formatos HDR principales, por lo que verá más detalles, incluso en áreas oscuras y brillantes, cuando esté transmitiendo contenido HDR.

      Visión y sonido cinematográficos. Dolby Vision y Dolby Atmos.
      Con la integración de Dolby Vision y Dolby Atmos, sus películas, programas y juegos lucen y suenan increíbles. ¡Vea la imagen que el director quería que usted viera: no más escenas decepcionantes que son demasiado oscuras para distinguirlas! Escuche cada palabra con claridad. Experimente efectos de sonido como si realmente estuvieran ocurriendo a su alrededor.

      El entretenimiento que le encanta con un poco de ayuda de Google.
      ¿Qué desea ver? Google TV reúne películas, programas y mucho más, desde todas sus aplicaciones y suscripciones, y las organiza solo para usted. Obtendrá sugerencias basadas en función de lo que le gusta e incluso puede usar la aplicación Google TV en su teléfono para personalizar su lista de seguimiento en cualquier lugar.`,
      imagen: 'assets/img/punto2/productos/smart-tv-philips-504k.webp',
      precioOriginal: 999999, 
      descuentoPorcentaje: 39,
      precio: Math.round(999999 * (1 - 39 / 100)),
      cantidadDisponible: 13
    },
    {
      nombre: 'Consola Playstation 5 1Tb Edición Digital Slim Incluye Bundle Ratchet & Clank + Returnal',
      descripcion: `Juega como nunca antes

      El paquete de edición digital de PlayStation®5 - Ratchet & Clank: Rift Apart y Returnal, libera aún más posibilidades de juego. Este paquete de gran valor incluye dos juegos aclamados por la crítica de PlayStation Studios; Ratchet & Clank: Rift Apart y Returnal. Experimente una carga ultrarrápida con un SSD de velocidad ultra alta, una inmersión más profunda con soporte para retroalimentación háptica, gatillos adaptativos y audio 3D.3 y una generación completamente nueva de increíbles juegos de PlayStation®. PS5® Digital Edition es una versión totalmente digital de la consola PS5® sin unidad de disco. Inicie sesión en su cuenta de PlayStation™ Network y vaya a PlayStation™Store para comprar y descargar juegos.



      Velocidad de la luz

      Aproveche el poder de una CPU, GPU y SSD personalizados con E/S integradas que reescriben las reglas de lo que puede hacer una consola PlayStation®.



      Juegos impresionantes

      Maravíllate con gráficos increíbles y experimenta nuevas funciones de PS5®. Juega un catálogo anterior de juegos de PS4® compatibles.



      Inmersión impresionante

      Descubra una experiencia de juego más profunda con soporte para retroalimentación háptica, gatillos adaptativos y tecnología de audio 3D.`,
      imagen: 'assets/img/punto2/productos/video-game-console-play-station-5.webp',
      precioOriginal: 1299999,
      descuentoPorcentaje: 8,
      precio: Math.round(1299999 * (1 - 8 / 100)),
      cantidadDisponible: 9
    },
    {
      nombre: 'Celular Samsung S25 256Gb Mint',
      descripcion: `¡Presentamos el Galaxy S25 256GB!
      Este impresionante dispositivo está diseñado para quienes desean estar a la vanguardia de la tecnología. Aquí hay algunas de sus características más destacadas:

      Procesador Potente: Con una velocidad de CPU de hasta 4.47GHz y un tipo de CPU Octa-Core, experimentarás un rendimiento sin igual.
      Pantalla Dinámica: Disfruta de una pantalla Dynamic AMOLED 2X de 6.2 pulgadas con una resolución FHD+ de 2340 x 1080 y una tasa de refresco de 120 Hz, brindando colores vibrantes y movimientos suaves.
      Cámara de Alta Resolución: Captura cada momento con la cámara trasera triple de 50MP + 10MP + 12MP y la cámara frontal de 12MP. ¡Perfecto para fotos y videos en calidad 8K!
      Almacenamiento Amplio: Con 256GB de almacenamiento y 12GB de memoria, tendrás espacio de sobra para todas tus aplicaciones, fotos y más.
      Conectividad Avanzada: Compatible con redes 5G, Wi-Fi 6E y Bluetooth v5.4, garantizando conexiones rápidas y estables en todo momento.
      Batería Duradera: Una capacidad de batería de 4000mAh te permite disfrutar de hasta 29 horas de reproducción de video sin interrupciones.
      Compatibilidad y Soporte: Compatible con una amplia gama de dispositivos Galaxy, Samsung DeX y SmartThings para una experiencia conectada y fluida.
      El Galaxy S25 256GB es la combinación perfecta de potencia, elegancia y tecnología avanzada. ¡Hazlo tuyo y lleva tu experiencia móvil al siguiente nivel!`,
      imagen: 'assets/img/punto2/productos/samsung-galaxy-s25.webp',
      precioOriginal: 1979999,
      descuentoPorcentaje: 15,
      precio: Math.round(1979999 * (1 - 15 / 100)),
      cantidadDisponible: 16
    },
    {
      nombre: 'Consola Nintendo Switch Oled White',
      descripcion: `¡Descubre la Nintendo Switch OLED Model White!
      Sumérgete en una experiencia de juego inigualable con la **Nintendo Switch OLED Model White**. Esta consola híbrida te permite jugar en casa en tu televisor o en el camino con una vibrante pantalla OLED de 7 pulgadas que ofrece colores brillantes y contrastes definidos.

      Características Destacadas
      Pantalla OLED de 7 pulgadas**: Visualiza juegos con colores vivos y contrastes nítidos.
      64 GB de almacenamiento interno**: Guarda y juega tus juegos favoritos sin preocupaciones.
      Base con puerto LAN**: Conecta tu consola al televisor para una experiencia de juego en línea más estable.
      Soporte ajustable**: Juega en modo tabletop con un soporte amplio y ajustable.
      Audio mejorado**: Disfruta de sonido superior en los modos portátil y tabletop.
      ¡No esperes más! **Compra ahora** y lleva la diversión a otro nivel con la Nintendo Switch OLED Model White.`,
      imagen: 'assets/img/punto2/productos/video-game-console-nintendo-switch-oled.webp',
      precioOriginal: 899999,
      descuentoPorcentaje: 0,
      precio: 899999,
      cantidadDisponible: 8
    }
  ];
}
