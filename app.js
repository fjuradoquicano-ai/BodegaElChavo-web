(function(){
  // session
  if(!localStorage.getItem('bodega-session') && location.pathname.endsWith('dashboard.html')){ location.href='index.html'; return; }
  const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));

  // Tabs
  if($('.tabs')){
    $$('.tabs .tab').forEach(t=>t.addEventListener('click', ()=>{
      $$('.tabs .tab').forEach(x=>x.classList.remove('active'));
      t.classList.add('active');
      const tab=t.dataset.tab;
      $$('.pane').forEach(p=>p.classList.remove('active'));
      $('#pane-'+tab).classList.add('active');
    }));
  }

  // ================= Productos =================
  const PKEY='bodega-products';
  let products=JSON.parse(localStorage.getItem(PKEY)||'[]');
  if(products.length===0){
    products=[
      {id:1,nombre:'Pilsen 620ml',marca:'Backus',precio:7.50,stock:24,fecha:'2026-01-15'},
      {id:2,nombre:'Cusqueña Trigo',marca:'AB InBev',precio:9.00,stock:12,fecha:'2025-12-30'},
      {id:3,nombre:'Ron Cartavio 750ml',marca:'Cartavio',precio:38.90,stock:6,fecha:'2027-06-01'}
    ];
    localStorage.setItem(PKEY, JSON.stringify(products));
  }
  const saveProducts=()=>localStorage.setItem(PKEY, JSON.stringify(products));
  const uid=()=>Math.max(0,...products.map(p=>p.id))+1;

  if($('#productsTable')){
    const tbody=$('#productsTable tbody');
    const dialog=$('#productDialog');
    const fNombre=$('#fNombre'), fMarca=$('#fMarca'), fPrecio=$('#fPrecio'), fStock=$('#fStock'), fFecha=$('#fFecha');
    let editingId=null;

    function render(list=products){
      tbody.innerHTML='';
      list.forEach(p=>{
        const tr=document.createElement('tr');
        tr.innerHTML=`<td>${p.nombre}</td><td>${p.marca}</td><td>${p.precio.toFixed(2)}</td><td>${p.stock}</td><td>${p.fecha}</td>
        <td><button data-edit="${p.id}">Editar</button> <button class="danger" data-del="${p.id}">Eliminar</button></td>`;
        tbody.appendChild(tr);
      });
    }
    render();

    $('#addBtn').addEventListener('click', ()=>{
      editingId=null; $('#dialogTitle').textContent='Nuevo producto';
      fNombre.value=fMarca.value=fPrecio.value=fStock.value=fFecha.value=''; dialog.showModal();
    });

    tbody.addEventListener('click', e=>{
      const idEdit=e.target.getAttribute('data-edit'), idDel=e.target.getAttribute('data-del');
      if(idEdit){
        const p=products.find(x=>x.id==idEdit); if(!p) return;
        editingId=p.id; $('#dialogTitle').textContent='Editar producto';
        fNombre.value=p.nombre; fMarca.value=p.marca; fPrecio.value=p.precio; fStock.value=p.stock; fFecha.value=p.fecha;
        dialog.showModal();
      } else if(idDel){
        const id=parseInt(idDel,10);
        products=products.filter(p=>p.id!==id);
        saveProducts(); render();
      }
    });

    $('#productForm').addEventListener('submit', e=>{
      e.preventDefault();
      const nuevo={id:editingId??uid(), nombre:fNombre.value.trim(), marca:fMarca.value.trim(),
                   precio:parseFloat(fPrecio.value), stock:parseInt(fStock.value,10), fecha:fFecha.value};
      if(editingId){ products=products.map(p=>p.id===editingId?nuevo:p); } else { products.push(nuevo); }
      saveProducts(); render(); dialog.close();
    });

    $('#searchInput').addEventListener('input', e=>{
      const q=e.target.value.toLowerCase();
      render(products.filter(p=>p.nombre.toLowerCase().includes(q)||p.marca.toLowerCase().includes(q)));
    });
  }

  // ================= Proveedores =================
  const RKEY='bodega-proveedores';
  let proveedores=JSON.parse(localStorage.getItem(RKEY)||'[]');
  if(proveedores.length===0){
    proveedores=[
      {id:1,nombre:'Distribuidora El Trébol',ruc:'20123456789',telefono:'(01) 444-2222',direccion:'Av. Siempre Viva 123'},
      {id:2,nombre:'LicorHouse SAC',ruc:'20456789012',telefono:'(01) 555-8888',direccion:'Jr. Comercio 456'}
    ];
    localStorage.setItem(RKEY, JSON.stringify(proveedores));
  }
  const saveProv=()=>localStorage.setItem(RKEY, JSON.stringify(proveedores));
  const puid=()=>Math.max(0,...proveedores.map(p=>p.id))+1;

  if($('#provTable')){
    const tbody=$('#provTable tbody');
    const dialog=$('#provDialog');
    const pNombre=$('#pNombre'), pRuc=$('#pRuc'), pTelefono=$('#pTelefono'), pDireccion=$('#pDireccion');
    let editing=null;

    function renderProv(list=proveedores){
      tbody.innerHTML='';
      list.forEach(p=>{
        const tr=document.createElement('tr');
        tr.innerHTML=`<td>${p.nombre}</td><td>${p.ruc}</td><td>${p.telefono}</td><td>${p.direccion}</td>
        <td><button data-edit="${p.id}">Editar</button> <button class="danger" data-del="${p.id}">Eliminar</button></td>`;
        tbody.appendChild(tr);
      });
    }
    renderProv();

    $('#addProvBtn')?.addEventListener('click', ()=>{
      editing=null; pNombre.value=pRuc.value=pTelefono.value=pDireccion.value=''; dialog.showModal();
    });

    tbody.addEventListener('click', e=>{
      const idEdit=e.target.getAttribute('data-edit'), idDel=e.target.getAttribute('data-del');
      if(idEdit){
        const prov=proveedores.find(x=>x.id==idEdit); if(!prov) return;
        editing=prov.id; pNombre.value=prov.nombre; pRuc.value=prov.ruc; pTelefono.value=prov.telefono; pDireccion.value=prov.direccion;
        dialog.showModal();
      } else if(idDel){
        const id=parseInt(idDel,10);
        proveedores=proveedores.filter(x=>x.id!==id);
        saveProv(); renderProv();
      }
    });

    $('#provForm').addEventListener('submit', e=>{
      e.preventDefault();
      const nuevo={id:editing??puid(), nombre:pNombre.value.trim(), ruc:pRuc.value.trim(), telefono:pTelefono.value.trim(), direccion:pDireccion.value.trim()};
      if(editing){ proveedores=proveedores.map(x=>x.id===editing?nuevo:x); } else { proveedores.push(nuevo); }
      saveProv(); renderProv(); dialog.close();
    });

    $('#searchProv').addEventListener('input', e=>{
      const q=e.target.value.toLowerCase();
      renderProv(proveedores.filter(p=>p.nombre.toLowerCase().includes(q)||p.ruc.toLowerCase().includes(q)));
    });
  }

  // ================= Ventas =================
  const VKEY='bodega-ventas';
  let ventas=JSON.parse(localStorage.getItem(VKEY)||'[]');
  const saveVentas=()=>localStorage.setItem(VKEY, JSON.stringify(ventas));

  function calcularTotalDia(){
    const total = ventas.reduce((acc,v)=> acc + (v.cantidad * v.precio), 0);
    const el = document.getElementById('totalDia'); if(el) el.textContent = 'S/ ' + total.toFixed(2);
  }

  if($('#ventasTable')){
    const tbody=$('#ventasTable tbody');
    const dialog=$('#ventaDialog');
    const vFecha=$('#vFecha'), vProducto=$('#vProducto'), vCantidad=$('#vCantidad'), vPrecio=$('#vPrecio');
    let editing=null;

    function renderVentas(){
      tbody.innerHTML='';
      ventas.forEach(v=>{
        const sub = v.cantidad * v.precio;
        const tr=document.createElement('tr');
        tr.innerHTML=`<td>${v.fecha}</td><td>${v.producto}</td><td>${v.cantidad}</td><td>${v.precio.toFixed(2)}</td><td>${sub.toFixed(2)}</td>
        <td><button data-edit="${v.id}">Editar</button> <button class="danger" data-del="${v.id}">Eliminar</button></td>`;
        tbody.appendChild(tr);
      });
      calcularTotalDia();
    }
    renderVentas();

    document.getElementById('addVentaBtn').addEventListener('click', ()=>{
      editing=null; vFecha.value=''; vProducto.value=''; vCantidad.value=''; vPrecio.value=''; dialog.showModal();
    });

    tbody.addEventListener('click', e=>{
      const idEdit=e.target.getAttribute('data-edit'), idDel=e.target.getAttribute('data-del');
      if(idEdit){
        const v=ventas.find(x=>x.id==idEdit); if(!v) return;
        editing=v.id; vFecha.value=v.fecha; vProducto.value=v.producto; vCantidad.value=v.cantidad; vPrecio.value=v.precio; dialog.showModal();
      } else if(idDel){
        const id=parseInt(idDel,10);
        ventas=ventas.filter(x=>x.id!==id);
        saveVentas(); renderVentas();
      }
    });

    document.getElementById('ventaForm').addEventListener('submit', e=>{
      e.preventDefault();
      const nuevo={id: editing ?? (Math.max(0,...ventas.map(x=>x.id||0))+1),
                   fecha: vFecha.value, producto: vProducto.value.trim(),
                   cantidad: parseInt(vCantidad.value,10), precio: parseFloat(vPrecio.value)};
      if(editing){ ventas=ventas.map(x=>x.id===editing?nuevo:x); } else { ventas.push(nuevo); }
      saveVentas(); renderVentas(); dialog.close();
    });
  }

  // Logout
  $('#logoutBtn')?.addEventListener('click', ()=>{ localStorage.removeItem('bodega-session'); location.href='index.html'; });

})();