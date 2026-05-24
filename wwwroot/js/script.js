// Tu URL local de Node
const API_URL = "http://localhost:8015/productos";

function agregarProducto() {
    let nombreInput = $('#nombreProducto').val().trim();
    let precioInput = $('#precioProducto').val().trim();

    if(!nombreInput || !precioInput) {
        alert("Por favor, llena todos los campos.");
        return;
    }

    let nuevoProducto = {
        nombre: nombreInput,
        precio: parseFloat(precioInput) 
    };

    // AJAX POST exacto del profesor
    $.ajax({
        url: API_URL,
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(nuevoProducto),
        success: function(resultado) {
            alert('Producto agregado con éxito');
            $('#nombreProducto').val('');
            $('#precioProducto').val('');
            getProducts(); // Recarga dinámicamente con AJAX
        },
        error: function() {
            alert('Error al conectar con el servidor.');
        }
    });
}

function eliminarProducto(productId){
    if (!confirm("¿Estás seguro de que deseas eliminar este producto?")) {
        return;
    }

    $.ajax({
        url: API_URL + '/' + productId,
        type: 'DELETE',
        success: function(resultado) {
            alert('Producto eliminado correctamente.');
            getProducts(); // Actualiza la vista con AJAX
        },
        error: function() {
            alert('No se pudo eliminar el producto.');
        }
    });
}

function getProducts(){
    limpiar();

    // AJAX GET exacto del profesor para pintar las tarjetas
    $.ajax({
        url: API_URL,
        cache: false,
        type: 'GET',
        success: function (result) {
            if (result.length === 0) {
                $('#productos').html('<div class="col-12 alert alert-info">No hay productos en la tienda.</div>');
                return;
            }

            $.each(result, function(index, productos) {
                var itemHtml = `
                    <div class="col-12 col-sm-6 col-md-4 mb-4"> 
                        <div class="card shadow border-primary">
                            <div class="card-body">
                                <h4 class="text-primary fw-bold">${productos.nombre}</h4>
                                <h5>Precio: $${productos.precio}</h5>
                            </div>
                            <div class="card-footer bg-white d-flex justify-content-end">
                                <button class="btn btn-sm btn-outline-danger" onclick="eliminarProducto(${productos.id})">
                                    <i class="bi bi-trash"></i> Eliminar
                                </button>
                            </div>
                        </div>
                    </div>`;
                $('#productos').append(itemHtml);
            });
        },
        error: function() {
            alert("No se pudo conectar al servidor.");
        }
    });
}

function limpiar(){
    $('#productos').html("");
}