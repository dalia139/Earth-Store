  document.addEventListener("DOMContentLoaded", function() {
      const ordersBody = document.getElementById('ordersTableBody');
      const orders = JSON.parse(localStorage.getItem('orders')) || [];

      if (orders.length === 0) {
        ordersBody.innerHTML = `<tr><td colspan="6">No previous orders found.</td></tr>`;
        return;
      }

      ordersBody.innerHTML = '';

      orders.forEach(order => {
        const tr = document.createElement('tr');

        let statusClass = '';
        switch(order.status || order.payment) {
          case 'Delivered': statusClass = 'pt-badge--delivered'; break;
          case 'Processing': statusClass = 'pt-badge--processing'; break;
          case 'Cancelled': statusClass = 'pt-badge--cancelled'; break;
          default: statusClass = 'pt-badge--processing';
        }

      
        let dateOnly = order.deliveryTime;
        if (dateOnly) {
          if (dateOnly.includes("T")) {
            dateOnly = dateOnly.split("T")[0];
          } else if (dateOnly.includes(" ")) {
            dateOnly = dateOnly.split(" ")[0];
          }
        } else {
          dateOnly = "N/A";
        }

        
        let imagesHTML = '';
        if(order.itemsImages && order.itemsImages.length > 0){
          imagesHTML = order.itemsImages.map(src => `<img src="${src}" alt="Product">`).join(' ');
        } else {
          imagesHTML = `<span>-</span>`;
        }

        tr.innerHTML = `
          <td>${order.id}</td>
          <td>${order.items}</td>
          <td>${order.price}</td>
          <td>${dateOnly}</td>
          <td>${imagesHTML}</td>
          <td><span class="pt-badge ${statusClass}">${order.status || 'Processing'}</span></td>
        `;

        ordersBody.appendChild(tr);
      });
    });