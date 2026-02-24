import { ref } from 'vue'
import Card from '../components/Card.vue'

export default {
    name: 'FoodView',
    components: {
        Card
    },

    setup() {
        // Sample data - teammates will replace with real images later
        const foodItems = ref([
            {
                id: 1,
                title: 'Pizza',
                image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=Pizza'
            },
            {
                id: 2,
                title: 'Apple',
                image: 'https://via.placeholder.com/150/00FF00/FFFFFF?text=Apple'
            },
            {
                id: 3,
                title: 'Burger',
                image: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=Burger'
            }
        ])

        // Add new item
        const addItem = () => {
            const newId = foodItems.value.length + 1
            foodItems.value.push({
                id: newId,
                title: `Food ${newId}`,
                image: 'https://via.placeholder.com/150/CCCCCC/FFFFFF?text=New'
            })
        }

        // Remove item
        const removeItem = (index) => {
            if (foodItems.value.length > 1) {
                foodItems.value.splice(index, 1)
            } else {
                alert('You need at least one card!')
            }
        }

        // Return everything needed in the template
        return {
            foodItems,
            addItem,
            removeItem
        }
    }
}