document.addEventListener('DOMContentLoaded', function() {
    // Mock data source: a list of delivery tasks
    const deliveries = [
        {
            id: 1,
            address: '123 Main St, Anytown, USA',
            status: 'Pending'
        },
        {
            id: 2,
            address: '456 Oak Ave, Somecity, USA',
            status: 'Pending'
        },
        {
            id: 3,
            address: '789 Pine Ln, Otherville, USA',
            status: 'Out for Delivery'
        },
        {
            id: 4,
            address: '101 Maple Dr, Newplace, USA',
            status: 'Delivered'
        }
    ];

    const deliveryList = document.getElementById('delivery-list');

    // Function to render the delivery list
    function renderDeliveries() {
        if (!deliveryList) {
            console.error('Delivery list container not found!');
            return;
        }

        // Clear existing list items
        deliveryList.innerHTML = '';

        deliveries.forEach(delivery => {
            const listItem = document.createElement('li');

            const addressDiv = document.createElement('div');
            addressDiv.className = 'address';
            addressDiv.textContent = delivery.address;

            const statusDiv = document.createElement('div');
            statusDiv.className = 'status';
            statusDiv.textContent = `Status: ${delivery.status}`;

            listItem.appendChild(addressDiv);
            listItem.appendChild(statusDiv);

            deliveryList.appendChild(listItem);
        });
    }

    // Initial render of the deliveries
    renderDeliveries();
});
