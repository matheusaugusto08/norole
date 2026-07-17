document.addEventListener('DOMContentLoaded', function() {
  // Configurações Gerais
  
  // Atualizar data atual
  function updateCurrentDate() {
    const options = { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    };
    const now = new Date();
    const dateStr = now.toLocaleDateString('pt-BR', options);
    document.querySelector('#current-date span').textContent = dateStr;
  }
  updateCurrentDate();

  // Navegação e Layout

  // Alternar menu lateral
  const sidebarToggle = document.querySelector('.sidebar-toggle');
  const sidebar = document.querySelector('.sidebar');
  
  sidebarToggle.addEventListener('click', function() {
    sidebar.classList.toggle('collapsed');
    document.querySelector('.main-content').classList.toggle('expanded');
  });
  
  // Navegação entre seções
  const navLinks = document.querySelectorAll('.nav-link');
  const contentSections = document.querySelectorAll('.content-section');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remover classe active de todos os links e seções
      navLinks.forEach(l => l.classList.remove('active'));
      contentSections.forEach(section => section.classList.remove('active'));
      
      // Adicionar classe active ao link clicado
      this.classList.add('active');
      
      // Mostrar a seção correspondente
      const sectionId = this.getAttribute('data-section');
      document.getElementById(sectionId).classList.add('active');
      
      // Atualizar título da página
      document.getElementById('page-title').textContent = this.textContent.trim();
      
      // Atualizar breadcrumb
      const breadcrumbActive = document.querySelector('.breadcrumb .active');
      breadcrumbActive.textContent = this.textContent.trim();
    });
  });
  
  // Menu do usuário
  const userMenuToggle = document.querySelector('.user-menu-toggle');
  const userMenu = document.createElement('div');
  userMenu.className = 'user-menu-dropdown';
  userMenu.innerHTML = `
    <a href="#"><i class="fas fa-user"></i> Perfil</a>
    <a href="#"><i class="fas fa-cog"></i> Configurações</a>
    <a href="#"><i class="fas fa-sign-out-alt"></i> Sair</a>
  `;
  
  userMenuToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    const userInfo = this.closest('.user-info');
    
    if (userInfo.querySelector('.user-menu-dropdown')) {
      userInfo.removeChild(userMenu);
    } else {
      userInfo.appendChild(userMenu);
    }
  });
  
  // Fechar menu do usuário ao clicar fora
  document.addEventListener('click', function() {
    if (document.querySelector('.user-menu-dropdown')) {
      document.querySelector('.user-info').removeChild(userMenu);
    }
  });

  // Notificações
  
  const notificationBtn = document.querySelector('.notification-btn');
  const notificationDropdown = document.querySelector('.notification-dropdown');
  
  notificationBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    notificationDropdown.classList.toggle('show');
    
    // Marcar notificações como lidas
    if (notificationDropdown.classList.contains('show')) {
      const unreadNotifications = document.querySelectorAll('.notification-item.unread');
      unreadNotifications.forEach(notification => {
        notification.classList.remove('unread');
      });
      
      // Atualizar contador de notificações
      document.querySelector('.notification-badge').textContent = '0';
      document.querySelectorAll('.nav-notification').forEach(badge => {
        badge.textContent = '0';
      });
    }
  });
  
  // Fechar dropdown de notificações ao clicar fora
  document.addEventListener('click', function() {
    if (notificationDropdown.classList.contains('show')) {
      notificationDropdown.classList.remove('show');
    }
  });
  
  // Marcar todas como lidas
  const markAllReadBtn = document.querySelector('.mark-all-read');
  markAllReadBtn.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const unreadNotifications = document.querySelectorAll('.notification-item.unread');
    unreadNotifications.forEach(notification => {
      notification.classList.remove('unread');
    });
    
    // Atualizar contador de notificações
    document.querySelector('.notification-badge').textContent = '0';
    document.querySelectorAll('.nav-notification').forEach(badge => {
      badge.textContent = '0';
    });
  });
  
 // Status do Food Truck
  
  const statusToggle = document.querySelector('.status-toggle');
  const statusDropdown = document.querySelector('.status-dropdown');
  const statusOptions = document.querySelectorAll('.status-option');
  
  statusToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    statusDropdown.classList.toggle('show');
  });
  
  statusOptions.forEach(option => {
    option.addEventListener('click', function() {
      const status = this.getAttribute('data-status');
      const statusText = this.textContent.trim();
      const statusIndicator = this.querySelector('.status-indicator').cloneNode(true);
      
      // Atualizar botão de status
      const toggleStatusIndicator = statusToggle.querySelector('.status-indicator');
      const toggleStatusText = statusToggle.querySelector('.status-text');
      
      statusToggle.replaceChild(statusIndicator, toggleStatusIndicator);
      toggleStatusText.textContent = statusText;
      
      // Fechar dropdown
      statusDropdown.classList.remove('show');
      
      // Mostrar mensagem de status atualizado
      showAlert(`Status alterado para "${statusText}"`, 'success');
    });
  });
  
  // Fechar dropdown de status ao clicar fora
  document.addEventListener('click', function() {
    if (statusDropdown.classList.contains('show')) {
      statusDropdown.classList.remove('show');
    }
  });
  
  // Gráficos com Chart.js
  
  // Gráfico de Vendas por Hora
  const salesByHourCtx = document.getElementById('sales-by-hour-chart').getContext('2d');
  const salesByHourChart = new Chart(salesByHourCtx, {
    type: 'line',
    data: {
      labels: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'],
      datasets: [{
        label: 'Pedidos',
        data: [5, 12, 28, 18, 10, 22, 8],
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 2,
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
  
  // Gráfico de Métodos de Pagamento
  const paymentMethodsCtx = document.getElementById('payment-methods-chart').getContext('2d');
  const paymentMethodsChart = new Chart(paymentMethodsCtx, {
    type: 'doughnut',
    data: {
      labels: ['Dinheiro', 'Cartão de Crédito', 'Cartão de Débito', 'PIX'],
      datasets: [{
        data: [15, 35, 25, 25],
        backgroundColor: [
          'rgba(54, 162, 235, 0.7)',
          'rgba(255, 99, 132, 0.7)',
          'rgba(255, 206, 86, 0.7)',
          'rgba(75, 192, 192, 0.7)'
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'right'
        }
      }
    }
  });
  
  // Gráfico de Produtos Mais Vendidos
  const topProductsCtx = document.getElementById('top-products-chart').getContext('2d');
  const topProductsChart = new Chart(topProductsCtx, {
    type: 'bar',
    data: {
      labels: ['Hambúrguer Clássico', 'Batata Frita', 'Hambúrguer Bacon', 'Refrigerante', 'Suco Natural'],
      datasets: [{
        label: 'Vendas',
        data: [18, 25, 12, 35, 8],
        backgroundColor: [
          'rgba(255, 99, 132, 0.7)',
          'rgba(54, 162, 235, 0.7)',
          'rgba(255, 206, 86, 0.7)',
          'rgba(75, 192, 192, 0.7)',
          'rgba(153, 102, 255, 0.7)'
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
  
  // Gráfico de Vendas por Categoria (Relatórios)
  const categorySalesCtx = document.getElementById('category-sales-chart').getContext('2d');
  const categorySalesChart = new Chart(categorySalesCtx, {
    type: 'pie',
    data: {
      labels: ['Hambúrguers', 'Acompanhamentos', 'Bebidas', 'Sobremesas'],
      datasets: [{
        data: [45, 30, 20, 5],
        backgroundColor: [
          'rgba(255, 99, 132, 0.7)',
          'rgba(54, 162, 235, 0.7)',
          'rgba(255, 206, 86, 0.7)',
          'rgba(75, 192, 192, 0.7)'
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'right'
        }
      }
    }
  });
  
  // Gráfico de Despesas por Categoria
  const expensesByCategoryCtx = document.getElementById('expenses-by-category-chart').getContext('2d');
  const expensesByCategoryChart = new Chart(expensesByCategoryCtx, {
    type: 'bar',
    data: {
      labels: ['Ingredientes', 'Combustível', 'Manutenção', 'Marketing', 'Outros'],
      datasets: [{
        label: 'Valor (R$)',
        data: [1200, 450, 300, 250, 200],
        backgroundColor: 'rgba(54, 162, 235, 0.7)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
  
  // Filtros de gráficos
  const chartFilters = document.querySelectorAll('.chart-filter');
  chartFilters.forEach(filter => {
    filter.addEventListener('click', function() {
      chartFilters.forEach(f => f.classList.remove('active'));
      this.classList.add('active');
      
      // Simular mudança de dados (em um sistema real, isso buscaria novos dados)
      const chartTitle = this.closest('.card-header').querySelector('h3').textContent;
      showAlert(`Filtro "${this.textContent}" aplicado ao gráfico "${chartTitle}"`, 'info');
    });
  });
  
// 
// Seção de Pedidos
// 

// Inicialização da seção de pedidos
function initializeOrdersSection() {
    console.log('Inicializando seção de pedidos...');
    
    // Inicializar botão novo pedido
    initializeNewOrderButton();
    
    // Inicializar sistema de eventos
    initializeOrdersEventSystem();
    
    // Inicializar busca
    initializeSearch();
    
    // Inicializar filtros
    initializeFilters();
    
    // Atualizar contadores
    updateOrdersCount();
    
    console.log('Seção de pedidos inicializada com sucesso!');
}

// Botão de Novo Pedido
function initializeNewOrderButton() {
    console.log('Procurando botão novo pedido...');
    
    // Tentar diferentes seletores possíveis
    let newOrderBtn = document.querySelector('.section-actions .btn-primary');
    
    if (!newOrderBtn) {
        newOrderBtn = document.querySelector('#pedidos .btn-primary');
    }
    
    if (!newOrderBtn) {
        newOrderBtn = document.querySelector('.btn-primary');
    }
    
    if (newOrderBtn) {
        console.log('Botão encontrado:', newOrderBtn);
        
        // Remover event listeners antigos
        const newBtn = newOrderBtn.cloneNode(true);
        newOrderBtn.parentNode.replaceChild(newBtn, newOrderBtn);
        
        // Adicionar novo event listener
        newBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Botão novo pedido clicado!');
            createNewOrderModal();
        });
        
        newBtn.setAttribute('data-initialized', 'true');
    } else {
        console.error('Botão novo pedido não encontrado!');
    }
}

// Modal de Novo Pedido
function createNewOrderModal() {
    console.log('Criando modal de novo pedido...');
    
    // Verificar se já existe um modal aberto
    if (document.querySelector('.modal')) {
        console.log('Modal já está aberto');
        return;
    }

    const orderForm = `
        <div class="modal active">
            <div class="modal-overlay"></div>
            <div class="modal-container">
                <div class="modal-header">
                    <h3>📝 Criar Novo Pedido</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="order-form">
                        <div class="form-group">
                            <label>👤 Cliente</label>
                            <input type="text" id="customer-name" class="setting-input" placeholder="Nome do cliente" required>
                        </div>
                        <div class="form-group">
                            <label>📞 Telefone</label>
                            <input type="tel" id="customer-phone" class="setting" maxlength="11" placeholder="(11) 99999-9999">
                        </div>
                        <div class="form-group">
                            <label>📦 Tipo de Pedido</label>
                            <select id="order-type" class="setting-select" required>
                                <option value="">Selecione...</option>
                                <option value="delivery">🚚 Delivery</option>
                                <option value="balcao">🏪 Balcão</option>
                            </select>
                        </div>
                      <div class="form-group">
                      <label>🍔 Itens do Pedido</label>
                      <select id="order-items" class="setting-select" multiple style="height: 120px">
        <option value="X-Tudo Artesanal" data-price="26.99">🍔 X-Tudo Artesanal - R$ 26,99</option>
        <option value="Duplo Smash Burger" data-price="29.99">🍔 Duplo Smash Burger - R$ 29,99</option>
        <option value="Triplo Smash Burger" data-price="34.99">🍔 Triplo Smash Burger - R$ 34,99</option>
        <option value="Burger Especial de Catupiry" data-price="29.99">🍔 Burger Especial de Catupiry - R$ 29,99</option>
        <option value="Cachorro Quente" data-price="14.99">🌭 Cachorro-Quente - R$ 14,99</option>
        <option value="Burger Especial Catupiry + Batata + Coca-Cola" data-price="40.90">🍔🍟🥤 Burger Especial Catupiry + Batata + Coca-Cola - R$ 40,90</option>
        <option value="Duplo Smash Burger + Batata + Coca-Cola" data-price="42.90">🍔🍟🥤 Duplo Smash Burger + Batata + Coca-Cola - R$ 42,90</option>
        <option value="X-Tudo Artesanal + Batata + Coca-Cola" data-price="37.90">🍔🍟🥤 X-Tudo Artesanal + Batata + Coca-Cola - R$ 37,90</option>
        <option value="Porção de batata frita" data-price="12.00">🍟 Porção de Batata Frita - R$ 12,00</option>
        <option value="Porção de batata frita suprema" data-price="14.90">🍟 Porção de Batata Frita suprema - R$ 14,90</option>
        <option value="Porção de Onion Rings" data-price="14.00">🧅 Porção de Onion Rings - R$ 14,00</option>
        <option value="refrigerante" data-price="5.00">🥤 Refrigerante lata - R$ 5,00</option>
        <option value="refrigerante 1L" data-price="8.00">🥤 Refrigerante 1L - R$ 8,00</option>
        <option value="suco-natural Laranja" data-price="7.00">🍹 Suco Natural Laranja - R$ 7,00</option>
        <option value="suco-natural Limão" data-price="7.00">🍹 Suco Natural Limão - R$ 7,00</option>
        <option value="suco-natural Abacaxi" data-price="7.00">🍹 Suco Natural Abacaxi - R$ 7,00</option>   
        <option value="suco-natural Maracujá" data-price="7.00">🍹 Suco Natural Maracujá - R$ 7,00</option>   
        <option value="Água Mineral" data-price="3.00">🫗 Água Mineral - R$ 3,00</option> 
    </select>
                            <small style="color: #666; font-size: 12px; display: block; margin-top: 5px;">
                                💡 Segure Ctrl (Windows) ou Command (Mac) para selecionar múltiplos itens
                            </small>
                        </div>
                        <div class="form-group">
                            <label>📝 Observações</label>
                            <textarea id="order-notes" class="setting-textarea" rows="3" placeholder="Alguma observação especial..."></textarea>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary modal-close-btn">Cancelar</button>
                            <button type="submit" class="btn btn-primary"> Criar Pedido</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', orderForm);
    console.log('Modal criado com sucesso');
    
    // Configurar eventos do modal
    setupModalEvents();
}

function setupModalEvents() {
    // Fechar modal
    const closeModal = function() {
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.remove();
            console.log('Modal fechado');
        }
    };
    
    // Eventos de fechar
    document.querySelector('.modal-overlay').addEventListener('click', closeModal);
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    document.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    
    // Submeter formulário
    document.getElementById('order-form').addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Formulário submetido');
        
        // Coletar dados
        const formData = {
            customer: document.getElementById('customer-name').value,
            phone: document.getElementById('customer-phone').value,
            type: document.getElementById('order-type').value,
            notes: document.getElementById('order-notes').value
        };
        
        // Validar dados
        if (!formData.customer.trim()) {
            showAlert('❌ Digite o nome do cliente!', 'error');
            return;
        }
        
        if (!formData.type) {
            showAlert('❌ Selecione o tipo de pedido!', 'error');
            return;
        }
        
        const selectedItems = Array.from(document.getElementById('order-items').selectedOptions);
        if (selectedItems.length === 0) {
            showAlert('❌ Selecione pelo menos um item!', 'error');
            return;
        }
        
        // Calcular total
        const itemsList = selectedItems.map(item => item.textContent);
        const total = selectedItems.reduce((sum, item) => {
            return sum + parseFloat(item.getAttribute('data-price'));
        }, 0);
        
        // Criar pedido
        const orderId = Math.floor(Math.random() * 1000) + 1300;
        const orderData = {
            id: orderId,
            customer: formData.customer,
            phone: formData.phone,
            type: formData.type,
            items: itemsList,
            total: total,
            notes: formData.notes
        };
        
        addNewOrderToList(orderData);
        showAlert(`✅ Pedido #${orderId} criado com sucesso!`, 'success');
        
        // Fechar modal
        closeModal();
    });
}

// Adicionar pedido à lista
function addNewOrderToList(orderData) {
    console.log('Adicionando pedido à lista:', orderData);
    
    const ordersTable = document.querySelector('.orders-table tbody');
    
    if (!ordersTable) {
        console.error('Tabela de pedidos não encontrada!');
        return;
    }
    
    // Criar HTML do pedido
    const orderTypeText = orderData.type === 'delivery' ? '🚚 Delivery' : '🏪 Balcão';
    const phoneText = orderData.phone || '-';
    const itemsHtml = orderData.items.map(item => `<span>${item}</span>`).join('');
    
    const newOrderRow = document.createElement('tr');
    newOrderRow.className = 'order-row';
    
    // Salvar observações no data attribute
    if (orderData.notes && orderData.notes.trim()) {
        newOrderRow.setAttribute('data-observations', orderData.notes.trim());
    } else {
        newOrderRow.setAttribute('data-observations', 'Nenhuma observação registrada');
    }
    
    newOrderRow.innerHTML = `
        <td>
            <div class="order-info">
                <strong>#${orderData.id}</strong>
                <span class="order-type">${orderTypeText}</span>
            </div>
        </td>
        <td>
            <div class="customer-info">
                <strong>${orderData.customer}</strong>
                <p>${phoneText}</p>
            </div>
        </td>
        <td>
            <div class="order-items">
                ${itemsHtml}
            </div>
        </td>
        <td><strong>R$ ${orderData.total.toFixed(2).replace('.', ',')}</strong></td>
        <td>${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</td>
        <td><span class="status-badge waiting">⏳ Aguardando</span></td>
        <td>
            <div class="action-buttons">
                <button class="btn btn-sm btn-success"> Preparar</button>
                <button class="btn btn-sm btn-secondary"> Detalhes</button>
                <button class="btn btn-sm btn-danger"> Excluir</button>
            </div>
        </td>
    `;
    
    // Adicionar à tabela
    if (ordersTable.firstChild) {
        ordersTable.insertBefore(newOrderRow, ordersTable.firstChild);
    } else {
        ordersTable.appendChild(newOrderRow);
    }
    
    // Animar entrada
    animateOrderEntry(newOrderRow);
    
    // Atualizar contadores
    updateOrdersCount();
    
    console.log('Pedido adicionado com sucesso');
}

function animateOrderEntry(orderRow) {
    orderRow.style.opacity = '0';
    orderRow.style.transform = 'translateY(-20px)';
    orderRow.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
        orderRow.style.opacity = '1';
        orderRow.style.transform = 'translateY(0)';
    }, 10);
}

// Sistema de eventos para pedidos
function initializeOrdersEventSystem() {
    console.log('Inicializando sistema de eventos...');
    
    // Usar delegação de eventos para funcionar com todos os pedidos
    document.addEventListener('click', function(e) {
        const target = e.target;
        
        // Botão Preparar/Enviar/Entregue
        if (target.classList.contains('btn-success') && target.closest('.order-row')) {
            e.preventDefault();
            const orderRow = target.closest('.order-row');
            handleStatusUpdate(orderRow, target);
        }
        
        // Botão Excluir
        if (target.classList.contains('btn-danger') && target.closest('.order-row')) {
            e.preventDefault();
            const orderRow = target.closest('.order-row');
            handleOrderDelete(orderRow);
        }
        
        // Botão Detalhes
        if (target.classList.contains('btn-secondary') && target.closest('.order-row')) {
            e.preventDefault();
            const orderRow = target.closest('.order-row');
            handleOrderDetails(orderRow);
        }
    });
}

function handleStatusUpdate(orderRow, button) {
    const statusBadge = orderRow.querySelector('.status-badge');
    let currentStatus = statusBadge.textContent.trim();
    
    console.log('Status atual:', currentStatus);
    
    // Remover emojis para comparação
    currentStatus = currentStatus.replace(/[^\w\s]/gu, '').trim();
    console.log('Status limpo:', currentStatus);
    
    let nextStatus, nextStatusClass, buttonText, nextStatusDisplay;
    
    switch(currentStatus) {
        case 'Aguardando':
            nextStatus = 'preparing';
            nextStatusClass = 'preparing';
            buttonText = '🚚 Enviar';
            nextStatusDisplay = '👨‍🍳 Preparando';
            break;
        case 'Preparando':
            nextStatus = 'on-the-way';
            nextStatusClass = 'on-the-way';
            buttonText = '✅ Entregue';
            nextStatusDisplay = '🚚 A caminho';
            break;
        case 'A caminho':
            nextStatus = 'delivered';
            nextStatusClass = 'delivered';
            buttonText = '🏁 Finalizado';
            nextStatusDisplay = '✅ Entregue';
            break;
        case 'Entregue':
            // Não avança mais
            console.log('Pedido já entregue, não avança mais');
            return;
        default:
            console.log('Status desconhecido:', currentStatus);
            return;
    }
    
    console.log('Próximo status:', nextStatusDisplay);
    
    // Atualizar status
    statusBadge.textContent = nextStatusDisplay;
    statusBadge.className = `status-badge ${nextStatusClass}`;
    
    // Atualizar botão
    button.textContent = buttonText;
    
    // Se for o status final, desabilitar botão
    if (nextStatus === 'delivered') {
        button.disabled = true;
        button.classList.remove('btn-success');
        button.classList.add('btn-secondary');
    }
    
    const orderNumber = orderRow.querySelector('.order-info strong').textContent;
    showAlert(`🔄 ${orderNumber} agora está "${nextStatusDisplay}"`, 'success');
    updateOrdersCount();
}

function handleOrderDelete(orderRow) {
    const orderNumber = orderRow.querySelector('.order-info strong').textContent;
    
    if (confirm(`Tem certeza que deseja excluir o ${orderNumber}?`)) {
        // Animação de saída
        orderRow.style.opacity = '0';
        orderRow.style.transform = 'translateX(-100%)';
        orderRow.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            orderRow.remove();
            showAlert(`✅ ${orderNumber} excluído com sucesso!`, 'success');
            updateOrdersCount();
        }, 300);
    }
}

function handleOrderDetails(orderRow) {
    const orderNumber = orderRow.querySelector('.order-info strong').textContent;
    const customerName = orderRow.querySelector('.customer-info strong').textContent;
    const orderType = orderRow.querySelector('.order-type').textContent;
    const total = orderRow.querySelector('td:nth-child(4) strong').textContent;
    const status = orderRow.querySelector('.status-badge').textContent;
    const time = orderRow.querySelector('td:nth-child(5)').textContent;
    const phone = orderRow.querySelector('.customer-info p').textContent;
    
    const items = Array.from(orderRow.querySelectorAll('.order-items span'))
        .map(span => `• ${span.textContent}`)
        .join('\n');

    // Buscar observações salvas
    const observations = orderRow.getAttribute('data-observations') || 'Nenhuma observação registrada';
    
    const details = `
📦 PEDIDO ${orderNumber}
━━━━━━━━━━━━━━━━━━━━━━━━━
👤 CLIENTE: ${customerName}
📞 TELEFONE: ${phone}
📦 TIPO: ${orderType}
⏰ HORÁRIO: ${time}
💰 TOTAL: ${total}
📊 STATUS: ${status}

🍽️ ITENS:
${items}

📝 OBSERVAÇÕES:
${observations}
━━━━━━━━━━━━━━━━━━━━━━━━━
    `.trim();
    
    showAlert(details, 'info');
}

// Sistema de busca
function initializeSearch() {
    const searchInput = document.querySelector('.filter-search input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase().trim();
            const orderRows = document.querySelectorAll('.order-row');
            
            orderRows.forEach(row => {
                const rowText = row.textContent.toLowerCase();
                row.style.display = rowText.includes(searchTerm) ? '' : 'none';
            });
        });
    }
}

// Sistema de filtros
function initializeFilters() {
    // Filtros por status
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover active de todos
            filterTabs.forEach(t => t.classList.remove('active'));
            // Adicionar active no clicado
            this.classList.add('active');
            
            const filter = this.getAttribute('data-status');
            filterOrders(filter);
        });
    });
    
    // Filtro por período
    const periodSelect = document.querySelector('.filter-select');
    if (periodSelect) {
        periodSelect.addEventListener('change', function(e) {
            showAlert(`📅 Filtro aplicado: ${e.target.value}`, 'info');
        });
    }
}

function filterOrders(status) {
    const orderRows = document.querySelectorAll('.order-row');
    
    orderRows.forEach(row => {
        if (status === 'all') {
            row.style.display = '';
            return;
        }
        
        const rowStatus = row.querySelector('.status-badge').textContent.toLowerCase();
        let shouldShow = false;
        
        switch(status) {
            case 'waiting':
                shouldShow = rowStatus.includes('aguardando');
                break;
            case 'preparando':
                shouldShow = rowStatus.includes('preparando');
                break;
            case 'on-the-way':
                shouldShow = rowStatus.includes('caminho');
                break;
            case 'delivered':
                shouldShow = rowStatus.includes('entregue');
                break;
        }
        
        row.style.display = shouldShow ? '' : 'none';
    });
}

// Atualizar contadores
function updateOrdersCount() {
    const ordersCount = document.querySelectorAll('.order-row').length;
    const waitingCount = document.querySelectorAll('.order-row .status-badge.waiting').length;
    const preparingCount = document.querySelectorAll('.order-row .status-badge.preparing').length;
    const onTheWayCount = document.querySelectorAll('.order-row .status-badge.on-the-way').length;
    const deliveredCount = document.querySelectorAll('.order-row .status-badge.delivered').length;
    
    // Atualizar cards de estatísticas
    const statCards = document.querySelectorAll('.stat-card h3');
    if (statCards.length >= 4) {
        statCards[0].textContent = waitingCount;
        statCards[1].textContent = preparingCount;
        statCards[2].textContent = onTheWayCount;
        statCards[3].textContent = deliveredCount;
    }
}

// Sistema de alertas
function showAlert(message, type = 'info') {
    // Criar container se não existir
    let alertContainer = document.querySelector('.alert-container');
    if (!alertContainer) {
        alertContainer = document.createElement('div');
        alertContainer.className = 'alert-container';
        alertContainer.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            z-index: 10000;
            max-width: 500px;
        `;
        document.body.appendChild(alertContainer);
    }
    
    // Criar alerta
    const alert = document.createElement('div');
    alert.className = `custom-alert ${type}`;
    alert.style.cssText = `
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#e8f4fd'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#055160'};
        padding: 20px;
        margin-bottom: 10px;
        border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#b6dff7'};
        border-radius: 10px;
        box-shadow: 0 6px 20px rgba(0,0,0,0.15);
        font-family: 'Poppins', sans-serif;
        font-size: 14px;
        line-height: 1.6;
        white-space: pre-line;
        animation: slideInRight 0.3s ease;
        max-height: 70vh;
        overflow-y: auto;
    `;
    
    alert.innerHTML = `
        <div style="display: flex; align-items: flex-start; gap: 12px;">
            <span style="font-size: 18px; flex-shrink: 0; margin-top: 2px;">${getAlertIcon(type)}</span>
            <div style="flex: 1; min-width: 0;">
                <div style="font-weight: 600; margin-bottom: 8px; font-size: 15px; color: #333;">
                    ${type === 'info' ? '📋 Detalhes do Pedido' : type === 'success' ? '✅ Sucesso' : '❌ Erro'}
                </div>
                <div style="color: #555; line-height: 1.7; font-family: 'Courier New', monospace; font-size: 13px;">
                    ${message}
                </div>
            </div>
            <button class="alert-close" style="background: none; border: none; font-size: 20px; cursor: pointer; color: #666; flex-shrink: 0; padding: 5px;">&times;</button>
        </div>
    `;
    
    alertContainer.appendChild(alert);
    
    // Fechar alerta
    alert.querySelector('.alert-close').addEventListener('click', function() {
        alert.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    });
    
    // Auto-remover após 8 segundos (mais tempo para ler os detalhes)
    setTimeout(() => {
        if (alert.parentNode) {
            alert.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => alert.remove(), 300);
        }
    }, 8000);
}

function getAlertIcon(type) {
    switch(type) {
        case 'success': return '✅';
        case 'error': return '❌';
        default: return '📋';
    }
}
// INICIALIZAÇÃ

// Inicializar quando a seção for carregada
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM carregado - verificando seção de pedidos...');
    
    // Verificar se estamos na seção de pedidos
    const pedidosSection = document.getElementById('pedidos');
    if (pedidosSection && pedidosSection.classList.contains('active')) {
        console.log('Seção de pedidos ativa - inicializando...');
        setTimeout(initializeOrdersSection, 100);
    }
});

// Inicializar quando navegar para pedidos
document.addEventListener('click', function(e) {
    if (e.target.matches('.nav-link[data-section="pedidos"]')) {
        console.log('Navegando para pedidos...');
        setTimeout(initializeOrdersSection, 300);
    }
});

// Adicionar estilos de animação
if (!document.querySelector('#orders-animations')) {
    const style = document.createElement('style');
    style.id = 'orders-animations';
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .form-actions {
            display: flex;
            gap: 10px;
            justify-content: flex-end;
            margin-top: 20px;
            padding-top: 15px;
            border-top: 1px solid #eee;
        }
        
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: #333;
            font-size: 14px;
        }
        
        .setting-input, .setting-select, .setting-textarea {
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #ddd;
            border-radius: 6px;
            font-family: 'Poppins', sans-serif;
            font-size: 14px;
            transition: all 0.3s ease;
        }
        
        .setting-input:focus, .setting-select:focus, .setting-textarea:focus {
            outline: none;
            border-color: #E63946;
            box-shadow: 0 0 0 3px rgba(230, 57, 70, 0.1);
        }
        
        .setting-textarea {
            resize: vertical;
            min-height: 80px;
        }
        
        .order-row {
            transition: all 0.3s ease;
        }
        
        .custom-alert.info {
            background: #e8f4fd !important;
            border: 1px solid #b6dff7 !important;
            color: #055160 !important;
        }
    `;
    document.head.appendChild(style);
}

console.log('JavaScript da seção de Pedidos carregado!')
// Seção Cardápio - JavaScript COMPLETO E CORRIGID

// Variável para controlar duplicação
let isDuplicating = false;

// Inicialização da seção de cardápio
function initializeMenuSection() {
    console.log('Inicializando seção de cardápio...');
    
    // Inicializar botão novo item
    initializeNewItemButton();
    
    // Inicializar sistema de eventos
    initializeMenuEventSystem();
    
    // Inicializar busca
    initializeMenuSearch();
    
    // Inicializar filtros
    initializeMenuFilters();
    
    // Inicializar categorias
    initializeCategoryTabs();
    
    console.log('Seção de cardápio inicializada com sucesso!');
}

// Botão de Novo Item
function initializeNewItemButton() {
    console.log('Procurando botão novo item...');
    
    let newItemBtn = document.querySelector('#cardapio .btn-primary');
    
    if (!newItemBtn) {
        newItemBtn = document.querySelector('.btn-primary');
    }
    
    if (newItemBtn) {
        console.log('Botão novo item encontrado:', newItemBtn);
        
        // Remover event listeners antigos
        const newBtn = newItemBtn.cloneNode(true);
        newItemBtn.parentNode.replaceChild(newBtn, newItemBtn);
        
        // Adicionar novo event listener
        newBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Botão novo item clicado!');
            createNewItemModal();
        });
        
        newBtn.setAttribute('data-initialized', 'true');
    } else {
        console.error('Botão novo item não encontrado!');
    }
}

// Modal de Novo Item
function createNewItemModal() {
    console.log('Criando modal de novo item...');
    
    // Verificar se já existe um modal aberto
    if (document.querySelector('.modal')) {
        console.log('Modal já está aberto');
        return;
    }

    const itemForm = `
        <div class="modal active">
            <div class="modal-overlay"></div>
            <div class="modal-container" style="max-width: 600px;">
                <div class="modal-header">
                    <h3>🍽️ Adicionar Novo Item</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="item-form">
                        <div class="form-group">
                            <label>📝 Nome do Item</label>
                            <input type="text" id="item-name" class="setting-input" placeholder="Ex: Hambúrguer Especial" required>
                        </div>
                        
                        <div class="form-group">
                            <label>💰 Preço</label>
                            <input type="number" id="item-price" class="setting-input" step="0.01" min="0" placeholder="0.00" required>
                        </div>
                        
                        <div class="form-group">
                            <label>📂 Categoria</label>
                            <select id="item-category" class="setting-select" required>
                                <option value="">Selecione...</option>
                                <option value="burgers">🍔 Hambúrguers</option>
                                <option value="sides">🍟 Acompanhamentos</option>
                                <option value="drinks">🥤 Bebidas</option>
                                <option value="desserts">🍰 Sobremesas</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>📋 Descrição</label>
                            <textarea id="item-description" class="setting-textarea" rows="3" placeholder="Descreva o item..."></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label>🖼️ Imagem do Item</label>
                            <div style="border: 2px dashed #ddd; border-radius: 8px; padding: 20px; text-align: center; margin-bottom: 10px;">
                                <div id="image-preview" style="margin-bottom: 15px; display: none;">
                                    <img id="preview-img" src="" style="max-width: 200px; max-height: 150px; border-radius: 6px;">
                                </div>
                                <input type="file" id="item-image" accept="image/*" style="display: none;">
                                <button type="button" id="upload-trigger" class="btn btn-secondary" style="margin-bottom: 10px;">
                                    📁 Escolher Imagem
                                </button>
                                <div style="font-size: 12px; color: #666;">
                                    Formatos: JPG, PNG, GIF • Máx: 2MB
                                </div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label>📊 Status</label>
                            <div style="display: flex; gap: 15px; margin-top: 8px;">
                                <label style="display: flex; align-items: center; gap: 5px;">
                                    <input type="radio" name="item-status" value="active" checked>
                                    <span>✅ Disponível</span>
                                </label>
                                <label style="display: flex; align-items: center; gap: 5px;">
                                    <input type="radio" name="item-status" value="inactive">
                                    <span>❌ Indisponível</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary modal-close-btn">❌ Cancelar</button>
                            <button type="submit" class="btn btn-primary">✅ Adicionar Item</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', itemForm);
    console.log('Modal criado com sucesso');
    
    // Configurar eventos do modal
    setupItemModalEvents();
}

function setupItemModalEvents() {
    // Fechar modal
    const closeModal = function() {
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.remove();
            console.log('Modal fechado');
        }
    };
    
    // Eventos de fechar
    document.querySelector('.modal-overlay').addEventListener('click', closeModal);
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    document.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    
    // Configurar upload de imagem
    setupImageUpload();
    
    // Submeter formulário
    document.getElementById('item-form').addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Formulário de item submetido');
        
        // Coletar dados
        const formData = {
            name: document.getElementById('item-name').value,
            price: parseFloat(document.getElementById('item-price').value),
            category: document.getElementById('item-category').value,
            description: document.getElementById('item-description').value,
            image: document.getElementById('preview-img').src || 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop',
            status: document.querySelector('input[name="item-status"]:checked').value
        };
        
        // Validar dados
        if (!formData.name.trim()) {
            showAlert('❌ Digite o nome do item!', 'error');
            return;
        }
        
        if (!formData.price || formData.price <= 0) {
            showAlert('❌ Digite um preço válido!', 'error');
            return;
        }
        
        if (!formData.category) {
            showAlert('❌ Selecione uma categoria!', 'error');
            return;
        }
        
        // Gerar ID único
        const itemId = 'ITEM_' + Math.random().toString(36).substr(2, 9).toUpperCase();
        
        // Criar item
        const itemData = {
            id: itemId,
            name: formData.name,
            price: formData.price,
            category: formData.category,
            description: formData.description,
            image: formData.image,
            status: formData.status,
            sales: 0,
            createdAt: new Date().toISOString()
        };
        
        addNewItemToList(itemData);
        showAlert(`✅ "${formData.name}" adicionado ao cardápio!`, 'success');
        
        // Fechar modal
        closeModal();
    });
}

// Configurar upload de imagem
function setupImageUpload() {
    const fileInput = document.getElementById('item-image');
    const uploadTrigger = document.getElementById('upload-trigger');
    const imagePreview = document.getElementById('image-preview');
    const previewImg = document.getElementById('preview-img');
    
    // Abrir seletor de arquivos
    uploadTrigger.addEventListener('click', function() {
        fileInput.click();
    });
    
    // Processar imagem selecionada
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        
        if (file) {
            // Validar tipo de arquivo
            if (!file.type.match('image.*')) {
                showAlert('❌ Por favor, selecione apenas imagens!', 'error');
                return;
            }
            
            // Validar tamanho (2MB máximo)
            if (file.size > 2 * 1024 * 1024) {
                showAlert('❌ A imagem deve ter no máximo 2MB!', 'error');
                return;
            }
            
            const reader = new FileReader();
            
            reader.onload = function(e) {
                previewImg.src = e.target.result;
                imagePreview.style.display = 'block';
                uploadTrigger.textContent = '🔄 Trocar Imagem';
                showAlert('✅ Imagem carregada com sucesso!', 'success');
            };
            
            reader.onerror = function() {
                showAlert('❌ Erro ao carregar a imagem!', 'error');
            };
            
            reader.readAsDataURL(file);
        }
    });
    
    // Arrastar e soltar
    const dropZone = uploadTrigger.parentElement;
    
    dropZone.addEventListener('dragover', function(e) {
        e.preventDefault();
        dropZone.style.borderColor = '#E63946';
        dropZone.style.backgroundColor = 'rgba(230, 57, 70, 0.1)';
    });
    
    dropZone.addEventListener('dragleave', function(e) {
        e.preventDefault();
        dropZone.style.borderColor = '#ddd';
        dropZone.style.backgroundColor = '';
    });
    
    dropZone.addEventListener('drop', function(e) {
        e.preventDefault();
        dropZone.style.borderColor = '#ddd';
        dropZone.style.backgroundColor = '';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            fileInput.files = files;
            fileInput.dispatchEvent(new Event('change'));
        }
    });
}

// Adicionar item à lista
function addNewItemToList(itemData) {
    console.log('Adicionando item ao cardápio:', itemData);
    
    const itemsGrid = document.querySelector('.items-grid');
    
    if (!itemsGrid) {
        console.error('Grid de itens não encontrado!');
        return;
    }
    
    // Determinar ícone da categoria
    const categoryIcon = getCategoryIcon(itemData.category);
    const categoryText = getCategoryText(itemData.category);
    const statusText = itemData.status === 'active' ? '✅ Disponível' : '❌ Indisponível';
    const statusClass = itemData.status === 'active' ? 'active' : 'inactive';
    
    // Criar HTML do item
    const itemCard = document.createElement('div');
    itemCard.className = `menu-item-card ${statusClass}`;
    itemCard.setAttribute('data-category', itemData.category);
    itemCard.setAttribute('data-status', itemData.status);
    
    itemCard.innerHTML = `
        <div class="item-image">
            <img src="${itemData.image}" alt="${itemData.name}" 
                 onerror="this.src='https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop'">
            <div class="item-status ${statusClass}">${statusText}</div>
        </div>
        <div class="item-details">
            <div class="item-header">
                <h3>${itemData.name}</h3>
                <div class="item-price">R$ ${itemData.price.toFixed(2).replace('.', ',')}</div>
            </div>
            <p class="item-description">${itemData.description || 'Sem descrição'}</p>
            <div class="item-meta">
                <span class="item-category">${categoryIcon} ${categoryText}</span>
                <span class="item-sales">📊 Vendidos: ${itemData.sales}</span>
            </div>
            <div class="item-actions">
                <button class="btn btn-sm btn-primary edit-item">✏️ Editar</button>
                <button class="btn btn-sm btn-secondary duplicate-item">📋 Duplicar</button>
                <button class="btn btn-sm ${itemData.status === 'active' ? 'btn-warning' : 'btn-success'} toggle-status">
                    ${itemData.status === 'active' ? '🚫 Desativar' : '✅ Ativar'}
                </button>
                <button class="btn btn-sm btn-danger delete-item">🗑️ Excluir</button>
            </div>
        </div>
    `;
    
    // Adicionar ao grid
    itemsGrid.appendChild(itemCard);
    
    // Animar entrada
    animateItemEntry(itemCard);
    
    console.log('Item adicionado com sucesso');
}

function getCategoryIcon(category) {
    switch(category) {
        case 'burgers': return '🍔';
        case 'sides': return '🍟';
        case 'drinks': return '🥤';
        case 'desserts': return '🍰';
        default: return '📦';
    }
}

function getCategoryText(category) {
    switch(category) {
        case 'burgers': return 'Hambúrguers';
        case 'sides': return 'Acompanhamentos';
        case 'drinks': return 'Bebidas';
        case 'desserts': return 'Sobremesas';
        default: return 'Outros';
    }
}

function animateItemEntry(itemCard) {
    itemCard.style.opacity = '0';
    itemCard.style.transform = 'scale(0.8)';
    itemCard.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
        itemCard.style.opacity = '1';
        itemCard.style.transform = 'scale(1)';
    }, 10);
}

// Sistema de eventos para cardápio - CORRIGIDO
function initializeMenuEventSystem() {
    console.log('Inicializando sistema de eventos do cardápio...');
    
    // Usar delegação de eventos para funcionar com todos os itens
    document.addEventListener('click', function(e) {
        const target = e.target;
        const button = target.closest('button');
        
        if (!button) return;
        
        // Botão Editar
        if (button.classList.contains('edit-item')) {
            e.preventDefault();
            e.stopPropagation();
            const itemCard = button.closest('.menu-item-card');
            handleEditItem(itemCard);
        }
        
        // Botão Duplicar - COM CONTROLE DE DUPLICAÇÃO
        else if (button.classList.contains('duplicate-item') && !isDuplicating) {
            e.preventDefault();
            e.stopPropagation();
            const itemCard = button.closest('.menu-item-card');
            isDuplicating = true;
            handleDuplicateItem(itemCard);
            
            // Resetar após um tempo para evitar múltiplas duplicações
            setTimeout(() => {
                isDuplicating = false;
            }, 1000);
        }
        
        // Botão Ativar/Desativar
        else if (button.classList.contains('toggle-status')) {
            e.preventDefault();
            e.stopPropagation();
            const itemCard = button.closest('.menu-item-card');
            handleToggleStatus(itemCard, button);
        }
        
        // Botão Excluir
        else if (button.classList.contains('delete-item')) {
            e.preventDefault();
            e.stopPropagation();
            const itemCard = button.closest('.menu-item-card');
            handleDeleteItem(itemCard);
        }
    });
}

// Função EDITAR ITEM - COMPLETA E FUNCIONAL
function handleEditItem(itemCard) {
    const itemName = itemCard.querySelector('h3').textContent;
    const itemPrice = itemCard.querySelector('.item-price').textContent.replace('R$ ', '').replace(',', '.');
    const itemCategory = itemCard.getAttribute('data-category');
    const itemDescription = itemCard.querySelector('.item-description').textContent;
    const itemImage = itemCard.querySelector('img').src;
    const itemStatus = itemCard.getAttribute('data-status');
    
    console.log('Editando item:', {
        name: itemName,
        price: itemPrice,
        category: itemCategory,
        description: itemDescription,
        status: itemStatus
    });
    
    // Criar modal de edição
    createEditItemModal(itemCard, {
        name: itemName,
        price: parseFloat(itemPrice),
        category: itemCategory,
        description: itemDescription,
        image: itemImage,
        status: itemStatus
    });
}

// Modal de Edição de Item
function createEditItemModal(itemCard, itemData) {
    console.log('Criando modal de edição...');
    
    // Verificar se já existe um modal aberto
    if (document.querySelector('.modal')) {
        console.log('Modal já está aberto');
        return;
    }

    const editForm = `
        <div class="modal active">
            <div class="modal-overlay"></div>
            <div class="modal-container" style="max-width: 600px;">
                <div class="modal-header">
                    <h3>✏️ Editar Item</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="edit-item-form">
                        <div class="form-group">
                            <label>📝 Nome do Item</label>
                            <input type="text" id="edit-item-name" class="setting-input" value="${itemData.name}" required>
                        </div>
                        
                        <div class="form-group">
                            <label>💰 Preço</label>
                            <input type="number" id="edit-item-price" class="setting-input" step="0.01" min="0" value="${itemData.price.toFixed(2)}" required>
                        </div>
                        
                        <div class="form-group">
                            <label>📂 Categoria</label>
                            <select id="edit-item-category" class="setting-select" required>
                                <option value="burgers" ${itemData.category === 'burgers' ? 'selected' : ''}>🍔 Hambúrguers</option>
                                <option value="sides" ${itemData.category === 'sides' ? 'selected' : ''}>🍟 Acompanhamentos</option>
                                <option value="drinks" ${itemData.category === 'drinks' ? 'selected' : ''}>🥤 Bebidas</option>
                                <option value="desserts" ${itemData.category === 'desserts' ? 'selected' : ''}>🍰 Sobremesas</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>📋 Descrição</label>
                            <textarea id="edit-item-description" class="setting-textarea" rows="3">${itemData.description}</textarea>
                        </div>
                        
                        <div class="form-group">
                            <label>🖼️ Imagem do Item</label>
                            <div style="border: 2px dashed #ddd; border-radius: 8px; padding: 20px; text-align: center; margin-bottom: 10px;">
                                <div id="edit-image-preview" style="margin-bottom: 15px;">
                                    <img id="edit-preview-img" src="${itemData.image}" style="max-width: 200px; max-height: 150px; border-radius: 6px;">
                                </div>
                                <input type="file" id="edit-item-image" accept="image/*" style="display: none;">
                                <button type="button" id="edit-upload-trigger" class="btn btn-secondary" style="margin-bottom: 10px;">
                                    🔄 Trocar Imagem
                                </button>
                                <div style="font-size: 12px; color: #666;">
                                    Formatos: JPG, PNG, GIF • Máx: 2MB
                                </div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label>📊 Status</label>
                            <div style="display: flex; gap: 15px; margin-top: 8px;">
                                <label style="display: flex; align-items: center; gap: 5px;">
                                    <input type="radio" name="edit-item-status" value="active" ${itemData.status === 'active' ? 'checked' : ''}>
                                    <span>✅ Disponível</span>
                                </label>
                                <label style="display: flex; align-items: center; gap: 5px;">
                                    <input type="radio" name="edit-item-status" value="inactive" ${itemData.status === 'inactive' ? 'checked' : ''}>
                                    <span>❌ Indisponível</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary modal-close-btn">❌ Cancelar</button>
                            <button type="submit" class="btn btn-primary">💾 Salvar Alterações</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', editForm);
    console.log('Modal de edição criado com sucesso');
    
    // Configurar eventos do modal de edição
    setupEditModalEvents(itemCard);
}

function setupEditModalEvents(itemCard) {
    // Fechar modal
    const closeModal = function() {
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.remove();
            console.log('Modal de edição fechado');
        }
    };
    
    // Eventos de fechar
    document.querySelector('.modal-overlay').addEventListener('click', closeModal);
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    document.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    
    // Configurar upload de imagem
    setupEditImageUpload();
    
    // Submeter formulário
    document.getElementById('edit-item-form').addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Formulário de edição submetido');
        
        // Coletar dados
        const formData = {
            name: document.getElementById('edit-item-name').value,
            price: parseFloat(document.getElementById('edit-item-price').value),
            category: document.getElementById('edit-item-category').value,
            description: document.getElementById('edit-item-description').value,
            image: document.getElementById('edit-preview-img').src,
            status: document.querySelector('input[name="edit-item-status"]:checked').value
        };
        
        // Validar dados
        if (!formData.name.trim()) {
            showAlert('❌ Digite o nome do item!', 'error');
            return;
        }
        
        if (!formData.price || formData.price <= 0) {
            showAlert('❌ Digite um preço válido!', 'error');
            return;
        }
        
        // Atualizar item no card
        updateItemCard(itemCard, formData);
        showAlert(`✅ "${formData.name}" atualizado com sucesso!`, 'success');
        
        // Fechar modal
        closeModal();
    });
}

// Configurar upload de imagem para edição
function setupEditImageUpload() {
    const fileInput = document.getElementById('edit-item-image');
    const uploadTrigger = document.getElementById('edit-upload-trigger');
    const previewImg = document.getElementById('edit-preview-img');
    
    // Abrir seletor de arquivos
    uploadTrigger.addEventListener('click', function() {
        fileInput.click();
    });
    
    // Processar imagem selecionada
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        
        if (file) {
            // Validar tipo de arquivo
            if (!file.type.match('image.*')) {
                showAlert('❌ Por favor, selecione apenas imagens!', 'error');
                return;
            }
            
            // Validar tamanho (2MB máximo)
            if (file.size > 2 * 1024 * 1024) {
                showAlert('❌ A imagem deve ter no máximo 2MB!', 'error');
                return;
            }
            
            const reader = new FileReader();
            
            reader.onload = function(e) {
                previewImg.src = e.target.result;
                showAlert('✅ Imagem carregada com sucesso!', 'success');
            };
            
            reader.onerror = function() {
                showAlert('❌ Erro ao carregar a imagem!', 'error');
            };
            
            reader.readAsDataURL(file);
        }
    });
}

// Atualizar card do item
function updateItemCard(itemCard, itemData) {
    console.log('Atualizando card do item:', itemData);
    
    // Determinar ícone da categoria
    const categoryIcon = getCategoryIcon(itemData.category);
    const categoryText = getCategoryText(itemData.category);
    const statusText = itemData.status === 'active' ? '✅ Disponível' : '❌ Indisponível';
    const statusClass = itemData.status === 'active' ? 'active' : 'inactive';
    
    // Atualizar elementos do card
    itemCard.querySelector('h3').textContent = itemData.name;
    itemCard.querySelector('.item-price').textContent = `R$ ${itemData.price.toFixed(2).replace('.', ',')}`;
    itemCard.querySelector('.item-description').textContent = itemData.description || 'Sem descrição';
    itemCard.querySelector('img').src = itemData.image;
    itemCard.querySelector('.item-status').textContent = statusText;
    itemCard.querySelector('.item-status').className = `item-status ${statusClass}`;
    itemCard.querySelector('.item-category').innerHTML = `${categoryIcon} ${categoryText}`;
    
    // Atualizar atributos
    itemCard.setAttribute('data-category', itemData.category);
    itemCard.setAttribute('data-status', itemData.status);
    itemCard.className = `menu-item-card ${statusClass}`;
    
    // Atualizar botão de status
    const toggleBtn = itemCard.querySelector('.toggle-status');
    if (itemData.status === 'active') {
        toggleBtn.textContent = '🚫 Desativar';
        toggleBtn.classList.remove('btn-success');
        toggleBtn.classList.add('btn-warning');
    } else {
        toggleBtn.textContent = '✅ Ativar';
        toggleBtn.classList.remove('btn-warning');
        toggleBtn.classList.add('btn-success');
    }
    
    console.log('Card do item atualizado com sucesso');
}

// Função DUPLICAR ITEM - CORRIGIDA (apenas uma duplicação)
function handleDuplicateItem(itemCard) {
    const itemName = itemCard.querySelector('h3').textContent;
    const itemPrice = itemCard.querySelector('.item-price').textContent.replace('R$ ', '').replace(',', '.');
    const itemCategory = itemCard.getAttribute('data-category');
    const itemDescription = itemCard.querySelector('.item-description').textContent;
    const itemImage = itemCard.querySelector('img').src;
    
    console.log('Duplicando item:', itemName);
    
    // Criar cópia do item
    const itemId = 'ITEM_' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    const itemData = {
        id: itemId,
        name: `${itemName} (Cópia)`,
        price: parseFloat(itemPrice),
        category: itemCategory,
        description: itemDescription,
        image: itemImage,
        status: 'active',
        sales: 0,
        createdAt: new Date().toISOString()
    };
    
    addNewItemToList(itemData);
    showAlert(`📋 "${itemName}" duplicado com sucesso!`, 'success');
}

function handleToggleStatus(itemCard, button) {
    const currentStatus = itemCard.getAttribute('data-status');
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    const statusElement = itemCard.querySelector('.item-status');
    const itemName = itemCard.querySelector('h3').textContent;
    
    // Atualizar status
    itemCard.setAttribute('data-status', newStatus);
    itemCard.className = `menu-item-card ${newStatus}`;
    
    if (newStatus === 'active') {
        statusElement.textContent = '✅ Disponível';
        statusElement.className = 'item-status active';
        button.textContent = '🚫 Desativar';
        button.classList.remove('btn-success');
        button.classList.add('btn-warning');
        showAlert(`✅ "${itemName}" agora está disponível!`, 'success');
    } else {
        statusElement.textContent = '❌ Indisponível';
        statusElement.className = 'item-status inactive';
        button.textContent = '✅ Ativar';
        button.classList.remove('btn-warning');
        button.classList.add('btn-success');
        showAlert(`🚫 "${itemName}" foi desativado do cardápio!`, 'info');
    }
}

function handleDeleteItem(itemCard) {
    const itemName = itemCard.querySelector('h3').textContent;
    
    if (confirm(`🗑️ Tem certeza que deseja excluir "${itemName}" do cardápio?`)) {
        // Animação de saída
        itemCard.style.opacity = '0';
        itemCard.style.transform = 'scale(0.8)';
        itemCard.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            itemCard.remove();
            showAlert(`✅ "${itemName}" excluído do cardápio!`, 'success');
        }, 300);
    }
}

// Sistema de busca
function initializeMenuSearch() {
    const searchInput = document.querySelector('.menu-search');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase().trim();
            const itemCards = document.querySelectorAll('.menu-item-card');
            
            itemCards.forEach(card => {
                const cardText = card.textContent.toLowerCase();
                card.style.display = cardText.includes(searchTerm) ? '' : 'none';
            });
        });
    }
}

// Sistema de filtros
function initializeMenuFilters() {
    // Filtro por status
    const statusFilter = document.querySelector('.status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function(e) {
            filterItemsByStatus(e.target.value);
        });
    }
}

function filterItemsByStatus(status) {
    const itemCards = document.querySelectorAll('.menu-item-card');
    
    itemCards.forEach(card => {
        if (status === 'all') {
            card.style.display = '';
            return;
        }
        
        const cardStatus = card.getAttribute('data-status');
        card.style.display = cardStatus === status ? '' : 'none';
    });
}

// Sistema de categorias
function initializeCategoryTabs() {
    const categoryTabs = document.querySelectorAll('.category-tab');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover active de todos
            categoryTabs.forEach(t => t.classList.remove('active'));
            // Adicionar active no clicado
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            filterItemsByCategory(category);
        });
    });
}

function filterItemsByCategory(category) {
    const itemCards = document.querySelectorAll('.menu-item-card');
    
    itemCards.forEach(card => {
        if (category === 'all') {
            card.style.display = '';
            return;
        }
        
        const cardCategory = card.getAttribute('data-category');
        card.style.display = cardCategory === category ? '' : 'none';
    });
}

// Sistema de alertas
function showAlert(message, type = 'info') {
    // Criar container se não existir
    let alertContainer = document.querySelector('.alert-container');
    if (!alertContainer) {
        alertContainer = document.createElement('div');
        alertContainer.className = 'alert-container';
        alertContainer.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            z-index: 10000;
            max-width: 500px;
        `;
        document.body.appendChild(alertContainer);
    }
    
    // Criar alerta
    const alert = document.createElement('div');
    alert.className = `custom-alert ${type}`;
    alert.style.cssText = `
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#e8f4fd'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#055160'};
        padding: 15px 20px;
        margin-bottom: 10px;
        border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#b6dff7'};
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        font-family: 'Poppins', sans-serif;
        font-size: 14px;
        line-height: 1.5;
        white-space: pre-line;
        animation: slideInRight 0.3s ease;
    `;
    
    alert.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 16px;">${getAlertIcon(type)}</span>
            <span>${message}</span>
            <button class="alert-close" style="background: none; border: none; font-size: 18px; cursor: pointer; color: inherit; margin-left: auto;">&times;</button>
        </div>
    `;
    
    alertContainer.appendChild(alert);
    
    // Fechar alerta
    alert.querySelector('.alert-close').addEventListener('click', function() {
        alert.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    });
    
    // Auto-remover após 5 segundos
    setTimeout(() => {
        if (alert.parentNode) {
            alert.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => alert.remove(), 300);
        }
    }, 5000);
}

function getAlertIcon(type) {
    switch(type) {
        case 'success': return '✅';
        case 'error': return '❌';
        default: return 'ℹ️';
    }
}
// INICIALIZAÇÃ

// Inicializar quando a seção for carregada
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM carregado - verificando seção de cardápio...');
    
    // Verificar se estamos na seção de cardápio
    const cardapioSection = document.getElementById('cardapio');
    if (cardapioSection && cardapioSection.classList.contains('active')) {
        console.log('Seção de cardápio ativa - inicializando...');
        setTimeout(initializeMenuSection, 100);
    }
});

// Inicializar quando navegar para cardápio
document.addEventListener('click', function(e) {
    if (e.target.matches('.nav-link[data-section="cardapio"]')) {
        console.log('Navegando para cardápio...');
        setTimeout(initializeMenuSection, 300);
    }
});

console.log('JavaScript da seção de Cardápio carregado!');

// Seção Estoque - JavaScript COMPLET

// Inicialização da seção de estoque
function initializeStockSection() {
    console.log('Inicializando seção de estoque...');
    
    // Inicializar botão adicionar item
    initializeAddItemButton();
    
    // Inicializar sistema de eventos
    initializeStockEventSystem();
    
    // Inicializar busca
    initializeStockSearch();
    
    // Inicializar filtros
    initializeStockFilters();
    
    // Inicializar categorias
    initializeStockCategories();
    
    // Atualizar contadores
    updateStockCounters();
    
    console.log('Seção de estoque inicializada com sucesso!');
}

// Botão de Adicionar Item
function initializeAddItemButton() {
    console.log('Procurando botão adicionar item...');
    
    let addItemBtn = document.querySelector('#estoque .btn-primary');
    
    if (!addItemBtn) {
        addItemBtn = document.querySelector('.btn-primary');
    }
    
    if (addItemBtn) {
        console.log('Botão adicionar item encontrado:', addItemBtn);
        
        // Remover event listeners antigos
        const newBtn = addItemBtn.cloneNode(true);
        addItemBtn.parentNode.replaceChild(newBtn, addItemBtn);
        
        // Adicionar novo event listener
        newBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Botão adicionar item clicado!');
            createAddItemModal();
        });
        
        newBtn.setAttribute('data-initialized', 'true');
    } else {
        console.error('Botão adicionar item não encontrado!');
    }
}

// Modal de Adicionar Item ao Estoque
function createAddItemModal() {
    console.log('Criando modal de adicionar item...');
    
    // Verificar se já existe um modal aberto
    if (document.querySelector('.modal')) {
        console.log('Modal já está aberto');
        return;
    }

    const itemForm = `
        <div class="modal active">
            <div class="modal-overlay"></div>
            <div class="modal-container" style="max-width: 600px;">
                <div class="modal-header">
                    <h3>📦 Adicionar Item ao Estoque</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="stock-item-form">
                        <div class="form-group">
                            <label>📝 Nome do Item</label>
                            <input type="text" id="stock-item-name" class="setting-input" placeholder="Ex: Hambúrguer 150g" required>
                        </div>
                        
                        <div class="form-group">
                            <label>🏷️ Código do Item</label>
                            <input type="text" id="stock-item-code" class="setting-input" placeholder="Ex: EST001" required>
                        </div>
                        
                        <div class="form-group">
                            <label>📂 Categoria</label>
                            <select id="stock-item-category" class="setting-select" required>
                                <option value="">Selecione...</option>
                                <option value="carnes">Carnes</option>
                                <option value="laticinios">Laticínios</option>
                                <option value="paes">Pães</option>
                                <option value="vegetais">Vegetais</option>
                                <option value="bebidas">Bebidas</option>
                                <option value="condimentos">Condimentos</option>
                                <option value="embalagens">Embalagens</option>
                                <option value="outros">Outros</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>⚖️ Unidade de Medida</label>
                            <select id="stock-item-unit" class="setting-select" required>
                                <option value="unidades">Unidades</option>
                                <option value="kg">Quilogramas (kg)</option>
                                <option value="g">Gramas (g)</option>
                                <option value="litros">Litros (L)</option>
                                <option value="ml">Mililitros (ml)</option>
                                <option value="pacotes">Pacotes</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>💰 Valor Unitário (R$)</label>
                            <input type="number" id="stock-item-price" class="setting-input" step="0.01" min="0" placeholder="0.00" required>
                        </div>
                        
                        <div class="form-group">
                            <label>📊 Quantidade Atual</label>
                            <input type="number" id="stock-item-quantity" class="setting-input" step="0.1" min="0" placeholder="0" required>
                        </div>
                        
                        <div class="form-group">
                            <label>⚠️ Quantidade Mínima</label>
                            <input type="number" id="stock-item-min" class="setting-input" step="0.1" min="0" placeholder="0" required>
                        </div>
                        
                        <div class="form-group">
                            <label>📈 Quantidade Máxima</label>
                            <input type="number" id="stock-item-max" class="setting-input" step="0.1" min="0" placeholder="0" required>
                        </div>
                        
                        <div class="form-group">
                            <label>🏪 Fornecedor</label>
                            <input type="text" id="stock-item-supplier" class="setting-input" placeholder="Nome do fornecedor">
                        </div>
                        
                        <div class="form-group">
                            <label>📝 Observações</label>
                            <textarea id="stock-item-notes" class="setting-textarea" rows="3" placeholder="Observações sobre o item..."></textarea>
                        </div>
                        
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary modal-close-btn">❌ Cancelar</button>
                            <button type="submit" class="btn btn-primary">✅ Adicionar Item</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', itemForm);
    console.log('Modal criado com sucesso');
    
    // Configurar eventos do modal
    setupStockModalEvents();
}

function setupStockModalEvents() {
    // Fechar modal
    const closeModal = function() {
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.remove();
            console.log('Modal fechado');
        }
    };
    
    // Eventos de fechar
    document.querySelector('.modal-overlay').addEventListener('click', closeModal);
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    document.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    
    // Submeter formulário
    document.getElementById('stock-item-form').addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Formulário de estoque submetido');
        
        // Coletar dados
        const formData = {
            name: document.getElementById('stock-item-name').value,
            code: document.getElementById('stock-item-code').value,
            category: document.getElementById('stock-item-category').value,
            unit: document.getElementById('stock-item-unit').value,
            price: parseFloat(document.getElementById('stock-item-price').value),
            quantity: parseFloat(document.getElementById('stock-item-quantity').value),
            min: parseFloat(document.getElementById('stock-item-min').value),
            max: parseFloat(document.getElementById('stock-item-max').value),
            supplier: document.getElementById('stock-item-supplier').value,
            notes: document.getElementById('stock-item-notes').value
        };
        
        // Validar dados
        if (!formData.name.trim()) {
            showAlert('❌ Digite o nome do item!', 'error');
            return;
        }
        
        if (!formData.code.trim()) {
            showAlert('❌ Digite o código do item!', 'error');
            return;
        }
        
        if (!formData.category) {
            showAlert('❌ Selecione uma categoria!', 'error');
            return;
        }
        
        if (formData.quantity < 0) {
            showAlert('❌ A quantidade não pode ser negativa!', 'error');
            return;
        }
        
        if (formData.min > formData.max) {
            showAlert('❌ A quantidade mínima não pode ser maior que a máxima!', 'error');
            return;
        }
        
        // Calcular status baseado na quantidade
        const percentage = (formData.quantity / formData.max) * 100;
        let status = 'normal';
        let statusClass = 'normal';
        
        if (formData.quantity <= formData.min) {
            status = 'crítico';
            statusClass = 'critical';
        } else if (percentage <= 30) {
            status = 'baixo';
            statusClass = 'warning';
        }
        
        // Criar item
        const itemData = {
            name: formData.name,
            code: formData.code,
            category: formData.category,
            quantity: formData.quantity,
            unit: formData.unit,
            min: formData.min,
            max: formData.max,
            price: formData.price,
            supplier: formData.supplier,
            status: status,
            statusClass: statusClass,
            percentage: percentage,
            notes: formData.notes,
            createdAt: new Date().toISOString()
        };
        
        addNewStockItem(itemData);
        showAlert(`✅ "${formData.name}" adicionado ao estoque!`, 'success');
        
        // Fechar modal
        closeModal();
    });
}

// Adicionar item à lista de estoque
function addNewStockItem(itemData) {
    console.log('Adicionando item ao estoque:', itemData);
    
    const stockTable = document.querySelector('.stock-table tbody');
    
    if (!stockTable) {
        console.error('Tabela de estoque não encontrada!');
        return;
    }
    
    // Formatar valores
    const quantityDisplay = `${itemData.quantity} ${itemData.unit}`;
    const minDisplay = `${itemData.min} ${itemData.unit}`;
    const maxDisplay = `${itemData.max} ${itemData.unit}`;
    const priceDisplay = `R$ ${itemData.price.toFixed(2).replace('.', ',')}`;
    
    // Criar HTML do item
    const stockRow = document.createElement('tr');
    stockRow.className = `stock-row ${itemData.statusClass}`;
    
    stockRow.innerHTML = `
        <td>
            <div class="item-info">
                <strong>${itemData.name}</strong>
                <span class="item-code">${itemData.code}</span>
            </div>
        </td>
        <td>${getCategoryText(itemData.category)}</td>
        <td>
            <div class="quantity-info">
                <strong>${quantityDisplay}</strong>
                <div class="quantity-bar">
                    <div class="quantity-fill ${itemData.statusClass}" style="width: ${itemData.percentage}%"></div>
                </div>
            </div>
        </td>
        <td>${minDisplay}</td>
        <td>${maxDisplay}</td>
        <td>${priceDisplay}</td>
        <td><span class="status-badge ${itemData.statusClass}">${itemData.status}</span></td>
        <td>
            <div class="action-buttons">
                <button class="btn btn-sm btn-primary replenish-item">Repor</button>
                <button class="btn btn-sm btn-secondary edit-stock-item">Editar</button>
            </div>
        </td>
    `;
    
    // Adicionar observações como data attribute
    if (itemData.notes) {
        stockRow.setAttribute('data-notes', itemData.notes);
    }
    stockRow.setAttribute('data-supplier', itemData.supplier);
    stockRow.setAttribute('data-unit', itemData.unit);
    
    // Adicionar à tabela
    stockTable.appendChild(stockRow);
    
    // Animar entrada
    animateStockEntry(stockRow);
    
    // Atualizar contadores
    updateStockCounters();
    
    console.log('Item de estoque adicionado com sucesso');
}

function getCategoryText(category) {
    const categories = {
        'carnes': 'Carnes',
        'laticinios': 'Laticínios',
        'paes': 'Pães',
        'vegetais': 'Vegetais',
        'bebidas': 'Bebidas',
        'condimentos': 'Condimentos',
        'embalagens': 'Embalagens',
        'outros': 'Outros'
    };
    return categories[category] || category;
}

function animateStockEntry(stockRow) {
    stockRow.style.opacity = '0';
    stockRow.style.transform = 'translateY(-20px)';
    stockRow.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
        stockRow.style.opacity = '1';
        stockRow.style.transform = 'translateY(0)';
    }, 10);
}

// Sistema de eventos para estoque
function initializeStockEventSystem() {
    console.log('Inicializando sistema de eventos do estoque...');
    
    // Usar delegação de eventos para funcionar com todos os itens
    document.addEventListener('click', function(e) {
        const target = e.target;
        const button = target.closest('button');
        
        if (!button) return;
        
        // Botão Repor
        if (button.classList.contains('replenish-item')) {
            e.preventDefault();
            e.stopPropagation();
            const stockRow = button.closest('.stock-row');
            handleReplenishStock(stockRow);
        }
        
        // Botão Editar
        else if (button.classList.contains('edit-stock-item')) {
            e.preventDefault();
            e.stopPropagation();
            const stockRow = button.closest('.stock-row');
            handleEditStockItem(stockRow);
        }
    });
}

// Função REPOR ESTOQUE
function handleReplenishStock(stockRow) {
    const itemName = stockRow.querySelector('strong').textContent;
    const currentQuantity = parseFloat(stockRow.querySelector('.quantity-info strong').textContent);
    const maxQuantity = parseFloat(stockRow.querySelector('td:nth-child(5)').textContent);
    const unit = stockRow.getAttribute('data-unit');
    
    console.log('Repondo estoque:', itemName);
    
    // Criar modal de reposição
    const replenishForm = `
        <div class="modal active">
            <div class="modal-overlay"></div>
            <div class="modal-container" style="max-width: 500px;">
                <div class="modal-header">
                    <h3>📦 Repor Estoque</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="replenish-form">
                        <div class="form-group">
                            <label>Item: <strong>${itemName}</strong></label>
                        </div>
                        
                        <div class="form-group">
                            <label>Quantidade Atual: ${currentQuantity} ${unit}</label>
                        </div>
                        
                        <div class="form-group">
                            <label>Quantidade Máxima: ${maxQuantity} ${unit}</label>
                        </div>
                        
                        <div class="form-group">
                            <label>Quantidade para Adicionar</label>
                            <input type="number" id="replenish-quantity" class="setting-input" min="0.1" step="0.1" value="${maxQuantity - currentQuantity}" required>
                        </div>
                        
                        <div class="form-group">
                            <label>Fornecedor</label>
                            <input type="text" id="replenish-supplier" class="setting-input" value="${stockRow.getAttribute('data-supplier') || ''}" placeholder="Fornecedor">
                        </div>
                        
                        <div class="form-group">
                            <label>Custo Total (R$)</label>
                            <input type="number" id="replenish-cost" class="setting-input" step="0.01" min="0" placeholder="0.00">
                        </div>
                        
                        <div class="form-group">
                            <label>Observações</label>
                            <textarea id="replenish-notes" class="setting-textarea" rows="2" placeholder="Observações sobre a reposição..."></textarea>
                        </div>
                        
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary modal-close-btn">❌ Cancelar</button>
                            <button type="submit" class="btn btn-primary">✅ Confirmar Reposição</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', replenishForm);
    
    // Configurar eventos do modal de reposição
    setupReplenishModalEvents(stockRow, currentQuantity, maxQuantity, unit);
}

function setupReplenishModalEvents(stockRow, currentQuantity, maxQuantity, unit) {
    // Fechar modal
    const closeModal = function() {
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.remove();
        }
    };
    
    // Eventos de fechar
    document.querySelector('.modal-overlay').addEventListener('click', closeModal);
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    document.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    
    // Submeter formulário
    document.getElementById('replenish-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const addQuantity = parseFloat(document.getElementById('replenish-quantity').value);
        const newQuantity = currentQuantity + addQuantity;
        const supplier = document.getElementById('replenish-supplier').value;
        const cost = document.getElementById('replenish-cost').value;
        const notes = document.getElementById('replenish-notes').value;
        
        if (addQuantity <= 0) {
            showAlert('❌ A quantidade deve ser maior que zero!', 'error');
            return;
        }
        
        // Atualizar estoque
        updateStockQuantity(stockRow, newQuantity, supplier);
        
        if (cost) {
            showAlert(`✅ Estoque reposto! ${addQuantity} ${unit} adicionados. Custo: R$ ${parseFloat(cost).toFixed(2)}`, 'success');
        } else {
            showAlert(`✅ Estoque reposto! ${addQuantity} ${unit} adicionados.`, 'success');
        }
        
        closeModal();
    });
}

// Atualizar quantidade no estoque
function updateStockQuantity(stockRow, newQuantity, supplier) {
    const maxQuantity = parseFloat(stockRow.querySelector('td:nth-child(5)').textContent);
    const unit = stockRow.getAttribute('data-unit');
    
    // Atualizar quantidade
    stockRow.querySelector('.quantity-info strong').textContent = `${newQuantity} ${unit}`;
    
    // Atualizar fornecedor se fornecido
    if (supplier) {
        stockRow.setAttribute('data-supplier', supplier);
    }
    
    // Calcular nova porcentagem e status
    const percentage = Math.min((newQuantity / maxQuantity) * 100, 100);
    const quantityFill = stockRow.querySelector('.quantity-fill');
    const statusBadge = stockRow.querySelector('.status-badge');
    
    quantityFill.style.width = `${percentage}%`;
    
    // Atualizar status
    let newStatus = 'normal';
    let newStatusClass = 'normal';
    
    if (newQuantity <= parseFloat(stockRow.querySelector('td:nth-child(4)').textContent)) {
        newStatus = 'crítico';
        newStatusClass = 'critical';
    } else if (percentage <= 30) {
        newStatus = 'baixo';
        newStatusClass = 'warning';
    }
    
    // Atualizar classes e texto
    quantityFill.className = `quantity-fill ${newStatusClass}`;
    statusBadge.textContent = newStatus;
    statusBadge.className = `status-badge ${newStatusClass}`;
    stockRow.className = `stock-row ${newStatusClass}`;
    
    // Atualizar contadores
    updateStockCounters();
}

// Função EDITAR ITEM DE ESTOQUE
function handleEditStockItem(stockRow) {
    const itemName = stockRow.querySelector('strong').textContent;
    const itemCode = stockRow.querySelector('.item-code').textContent;
    const currentCategory = stockRow.querySelector('td:nth-child(2)').textContent.toLowerCase();
    const currentQuantity = parseFloat(stockRow.querySelector('.quantity-info strong').textContent);
    const minQuantity = parseFloat(stockRow.querySelector('td:nth-child(4)').textContent);
    const maxQuantity = parseFloat(stockRow.querySelector('td:nth-child(5)').textContent);
    const price = parseFloat(stockRow.querySelector('td:nth-child(6)').textContent.replace('R$ ', '').replace(',', '.'));
    const supplier = stockRow.getAttribute('data-supplier') || '';
    const notes = stockRow.getAttribute('data-notes') || '';
    const unit = stockRow.getAttribute('data-unit') || 'unidades';
    
    showAlert(`✏️ Editando: ${itemName}\n\n🔧 Funcionalidade em desenvolvimento...`, 'info');
}

// Sistema de busca
function initializeStockSearch() {
    const searchInput = document.querySelector('.stock-search');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase().trim();
            const stockRows = document.querySelectorAll('.stock-row');
            
            stockRows.forEach(row => {
                const rowText = row.textContent.toLowerCase();
                row.style.display = rowText.includes(searchTerm) ? '' : 'none';
            });
        });
    }
}

// Sistema de filtros
function initializeStockFilters() {
    // Filtros por status
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover active de todos
            filterTabs.forEach(t => t.classList.remove('active'));
            // Adicionar active no clicado
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterStockItems(filter);
        });
    });
    
    // Filtro por categoria
    const categoryFilter = document.querySelector('.category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function(e) {
            filterStockByCategory(e.target.value);
        });
    }
}

function filterStockItems(filter) {
    const stockRows = document.querySelectorAll('.stock-row');
    
    stockRows.forEach(row => {
        if (filter === 'all') {
            row.style.display = '';
            return;
        }
        
        const matchesFilter = 
            (filter === 'critical' && row.classList.contains('critical')) ||
            (filter === 'low' && row.classList.contains('warning')) ||
            (filter === 'normal' && row.classList.contains('normal'));
        
        row.style.display = matchesFilter ? '' : 'none';
    });
}

function filterStockByCategory(category) {
    const stockRows = document.querySelectorAll('.stock-row');
    
    stockRows.forEach(row => {
        if (category === 'all') {
            row.style.display = '';
            return;
        }
        
        const rowCategory = row.querySelector('td:nth-child(2)').textContent.toLowerCase();
        row.style.display = rowCategory.includes(category) ? '' : 'none';
    });
}

// Sistema de categorias
function initializeStockCategories() {
    // Já implementado nos filtros
}

// Atualizar contadores de estoque
function updateStockCounters() {
    const criticalCount = document.querySelectorAll('.stock-row.critical').length;
    const warningCount = document.querySelectorAll('.stock-row.warning').length;
    const normalCount = document.querySelectorAll('.stock-row.normal').length;
    
    // Atualizar cards de alerta
    const alertCards = document.querySelectorAll('.alert-card h3');
    if (alertCards.length >= 3) {
        alertCards[0].textContent = criticalCount;
        alertCards[1].textContent = warningCount;
        alertCards[2].textContent = normalCount;
    }
}

// Sistema de alertas (reutilizado da seção cardápio)
function showAlert(message, type = 'info') {
    // Criar container se não existir
    let alertContainer = document.querySelector('.alert-container');
    if (!alertContainer) {
        alertContainer = document.createElement('div');
        alertContainer.className = 'alert-container';
        alertContainer.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            z-index: 10000;
            max-width: 500px;
        `;
        document.body.appendChild(alertContainer);
    }
    
    // Criar alerta
    const alert = document.createElement('div');
    alert.className = `custom-alert ${type}`;
    alert.style.cssText = `
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#e8f4fd'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#055160'};
        padding: 15px 20px;
        margin-bottom: 10px;
        border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#b6dff7'};
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        font-family: 'Poppins', sans-serif;
        font-size: 14px;
        line-height: 1.5;
        white-space: pre-line;
        animation: slideInRight 0.3s ease;
    `;
    
    alert.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 16px;">${getAlertIcon(type)}</span>
            <span>${message}</span>
            <button class="alert-close" style="background: none; border: none; font-size: 18px; cursor: pointer; color: inherit; margin-left: auto;">&times;</button>
        </div>
    `;
    
    alertContainer.appendChild(alert);
    
    // Fechar alerta
    alert.querySelector('.alert-close').addEventListener('click', function() {
        alert.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    });
    
    // Auto-remover após 5 segundos
    setTimeout(() => {
        if (alert.parentNode) {
            alert.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => alert.remove(), 300);
        }
    }, 5000);
}

function getAlertIcon(type) {
    switch(type) {
        case 'success': return '✅';
        case 'error': return '❌';
        default: return 'ℹ️';
    }
}
// INICIALIZAÇÃ

// Inicializar quando a seção for carregada
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM carregado - verificando seção de estoque...');
    
    // Verificar se estamos na seção de estoque
    const estoqueSection = document.getElementById('estoque');
    if (estoqueSection && estoqueSection.classList.contains('active')) {
        console.log('Seção de estoque ativa - inicializando...');
        setTimeout(initializeStockSection, 100);
    }
});

// Inicializar quando navegar para estoque
document.addEventListener('click', function(e) {
    if (e.target.matches('.nav-link[data-section="estoque"]')) {
        console.log('Navegando para estoque...');
        setTimeout(initializeStockSection, 300);
    }
});

console.log('JavaScript da seção de Estoque carregado!');
  // Seção de Relatórios
  
  // Filtros de período
  const periodTabs = document.querySelectorAll('.period-tab');
  periodTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      periodTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      
      const period = this.getAttribute('data-period');
      updateReportsPeriod(period);
    });
  });
  
  function updateReportsPeriod(period) {
    const dateRange = document.querySelector('.date-range');
    
    if (period === 'custom') {
      dateRange.style.display = 'flex';
    } else {
      dateRange.style.display = 'none';
      
      // Simular atualização de relatórios (em um sistema real, isso buscaria novos dados)
      const periodText = document.querySelector(`.period-tab[data-period="${period}"]`).textContent;
      showAlert(`Relatórios atualizados para o período: ${periodText}`, 'info');
    }
  }
  
  // Exportar relatórios
  document.querySelectorAll('.report-export').forEach(btn => {
    btn.addEventListener('click', function() {
      const format = this.querySelector('i').className.includes('pdf') ? 'PDF' : 
                    this.querySelector('i').className.includes('excel') ? 'Excel' : 'CSV';
      const reportTitle = this.closest('.report-header').querySelector('h3').textContent;
      
      showAlert(`Relatório "${reportTitle}" exportado como ${format}`, 'success');
    });
  });
  
  // Seção de Despesas
  
  // Adicionar nova despesa
  const newExpenseBtn = document.querySelector('.btn-primary[data-section="despesas"]');
  newExpenseBtn.addEventListener('click', function() {
    const expenseForm = `
      <div class="modal">
        <div class="modal-content">
          <div class="modal-header">
            <h3>Adicionar Nova Despesa</h3>
            <button class="modal-close">&times;</button>
          </div>
          <div class="modal-body">
            <form id="expense-form">
              <div class="form-group">
                <label>Data</label>
                <input type="date" class="form-control" value="${new Date().toISOString().split('T')[0]}" required>
              </div>
              <div class="form-group">
                <label>Descrição</label>
                <input type="text" class="form-control" placeholder="Descrição da despesa" required>
              </div>
              <div class="form-group">
                <label>Categoria</label>
                <select class="form-control" required>
                  <option value="">Selecione...</option>
                  <option value="ingredientes">Ingredientes</option>
                  <option value="combustivel">Combustível</option>
                  <option value="manutencao">Manutenção</option>
                  <option value="marketing">Marketing</option>
                  <option value="outros">Outros</option>
                </select>
              </div>
              <div class="form-group">
                <label>Valor (R$)</label>
                <input type="number" class="form-control" step="0.01" min="0" placeholder="0,00" required>
              </div>
              <div class="form-group">
                <label>Fornecedor</label>
                <input type="text" class="form-control" placeholder="Nome do fornecedor">
              </div>
              <div class="form-group">
                <label>Status</label>
                <select class="form-control" required>
                  <option value="paid">Pago</option>
                  <option value="pending">Pendente</option>
                </select>
              </div>
              <div class="form-group">
                <label>Notas</label>
                <textarea class="form-control" rows="3" placeholder="Observações adicionais"></textarea>
              </div>
              <div class="form-actions">
                <button type="button" class="btn btn-secondary modal-close-btn">Cancelar</button>
                <button type="submit" class="btn btn-primary">Salvar Despesa</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', expenseForm);
    
    // Fechar modal
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    document.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    
    // Submeter formulário
    document.getElementById('expense-form').addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Simular salvamento da despesa
      showAlert('Despesa adicionada com sucesso', 'success');
      closeModal();
    });
    
    function closeModal() {
      document.querySelector('.modal').remove();
    }
  });
  
  // Seção de Configurações
  
  // Navegação entre configurações
  const settingsNavItems = document.querySelectorAll('.settings-nav-item');
  const settingsSections = document.querySelectorAll('.settings-section');
  
  settingsNavItems.forEach(item => {
    item.addEventListener('click', function() {
      settingsNavItems.forEach(i => i.classList.remove('active'));
      settingsSections.forEach(section => section.classList.remove('active'));
      
      this.classList.add('active');
      
      const settingsId = this.getAttribute('data-settings');
      document.getElementById(`${settingsId}-settings`).classList.add('active');
    });
  });
  
  // Salvar configurações
  const saveSettingsBtn = document.querySelector('.btn-primary[data-section="configuracoes"]');
  saveSettingsBtn.addEventListener('click', function() {
    showAlert('Configurações salvas com sucesso', 'success');
  });
  
  // Restaurar configurações padrão
  const resetSettingsBtn = document.querySelector('.btn-secondary[data-section="configuracoes"]');
  resetSettingsBtn.addEventListener('click', function() {
    if (confirm('Tem certeza que deseja restaurar todas as configurações para os valores padrão?')) {
      showAlert('Configurações restauradas para os valores padrão', 'success');
    }
  });
  
  // Adicionar novo usuário
  const addUserBtn = document.querySelector('#users-settings .btn-primary');
  addUserBtn.addEventListener('click', function() {
    const userForm = `
      <div class="modal">
        <div class="modal-content">
          <div class="modal-header">
            <h3>Adicionar Novo Usuário</h3>
            <button class="modal-close">&times;</button>
          </div>
          <div class="modal-body">
            <form id="user-form">
              <div class="form-group">
                <label>Nome</label>
                <input type="text" class="form-control" placeholder="Nome completo" required>
              </div>
              <div class="form-group">
                <label>E-mail</label>
                <input type="email" class="form-control" placeholder="E-mail" required>
              </div>
              <div class="form-group">
                <label>Perfil</label>
                <select class="form-control" required>
                  <option value="">Selecione...</option>
                  <option value="admin">Administrador</option>
                  <option value="manager">Gerente</option>
                  <option value="attendant">Atendente</option>
                </select>
              </div>
              <div class="form-group">
                <label>Senha</label>
                <input type="password" class="form-control" placeholder="Senha" required>
              </div>
              <div class="form-group">
                <label>Confirmar Senha</label>
                <input type="password" class="form-control" placeholder="Confirmar senha" required>
              </div>
              <div class="form-actions">
                <button type="button" class="btn btn-secondary modal-close-btn">Cancelar</button>
                <button type="submit" class="btn btn-primary">Salvar Usuário</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', userForm);
    
    // Fechar modal
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    document.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    
    // Submeter formulário
    document.getElementById('user-form').addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Simular criação de usuário
      showAlert('Usuário adicionado com sucesso', 'success');
      closeModal();
    });
    
    function closeModal() {
      document.querySelector('.modal').remove();
    }
  });
  
  // Backup manual
  const backupNowBtn = document.querySelector('#backup-settings .btn-primary');
  backupNowBtn.addEventListener('click', function() {
    showAlert('Backup criado com sucesso', 'success');
  });
  
  // Funções Auxiliares
  
  // Mostrar alerta
  function showAlert(message, type) {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.innerHTML = `
      <span>${message}</span>
      <button class="alert-close">&times;</button>
    `;
    
    document.body.appendChild(alert);
    
    // Fechar alerta
    alert.querySelector('.alert-close').addEventListener('click', function() {
      alert.remove();
    });
    
    // Remover alerta após 5 segundos
    setTimeout(() => {
      if (alert.parentNode) {
        alert.remove();
      }
    }, 5000);
  }
  
  // Simular busca
  const searchBox = document.querySelector('.search-box input');
  searchBox.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && this.value.trim()) {
      showAlert(`Buscando por: ${this.value.trim()}`, 'info');
    }
  });
  
  // Inicializar seção ativa
  document.querySelector('.nav-link.active').click();
});
// Modo Escuro/Claro
const darkModeToggle = document.querySelector('.dark-mode-toggle');
const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

// Verificar preferência do sistema ou localStorage
function checkDarkModePreference() {
  const isDarkMode = localStorage.getItem('darkMode') === 'true' || 
                     (localStorage.getItem('darkMode') === null && darkModeMediaQuery.matches);
  
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    darkModeToggle.setAttribute('title', 'Alternar para modo claro');
  } else {
    document.body.classList.remove('dark-mode');
    darkModeToggle.innerHTML ='<i class="fas fa-sun"></i>';
    darkModeToggle.setAttribute('title', 'Alternar para modo escuro');
  }
}

// Alternar modo escuro/claro
darkModeToggle.addEventListener('click', function() {
  const isDarkMode = document.body.classList.toggle('dark-mode');
  
  if (isDarkMode) {
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    darkModeToggle.setAttribute('title', 'Alternar para modo claro');
    localStorage.setItem('darkMode', 'true');
  } else {
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    darkModeToggle.setAttribute('title', 'Alternar para modo escuro');
    localStorage.setItem('darkMode', 'false');
  }
});

// Verificar preferência ao carregar
checkDarkModePreference();

// Observar mudanças na preferência do sistema
darkModeMediaQuery.addListener((e) => {
  if (localStorage.getItem('darkMode') === null) {
    checkDarkModePreference();
  }
});