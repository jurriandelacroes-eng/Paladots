import { ref } from 'vue'
import Card from '../components/Card.vue'
import Navigation from '../components/Navigation.vue'

export default {
    name: 'PeopleView.',
    components: {
        Card,
        Navigation
    },

    setup() {
        // People data - family members (Mom, Dad, Sister)
        const peopleItems = ref([
            {
                id: 1,
                title: 'Mom',
                image: 'https://via.placeholder.com/150/FFB6C1/000000?text='
            },
            {
                id: 2,
                title: 'Dad',
                image: 'https://via.placeholder.com/150/98FB98/000000?text='
            },
            {
                id: 3,
                title: 'Sister',
                image: 'https://via.placeholder.com/150/DDA0DD/000000?text='
            }
        ])

        // Add new person card
        const addItem = () => {
            const newId = peopleItems.value.length + 1
            let newTitle = ''

            // Suggestions for new cards when clicking ADD
            if (newId === 4) newTitle = 'Brother'
            else if (newId === 5) newTitle = 'Grandma'
            else if (newId === 6) newTitle = 'Grandpa'
            else newTitle = `Family ${newId}`

            peopleItems.value.push({
                id: newId,
                title: newTitle,
                image: 'https://via.placeholder.com/150/CCCCCC/FFFFFF?text=👤'
            })
        }

        // Remove person card
        const removeItem = (index) => {
            if (peopleItems.value.length > 1) {
                peopleItems.value.splice(index, 1)
            } else {
                alert('You need at least one card!')
            }
        }

        return {
            peopleItems,
            addItem,
            removeItem
        }
    }
}