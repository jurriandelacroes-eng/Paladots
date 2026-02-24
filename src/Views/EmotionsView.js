import { ref } from 'vue'
import Card from '../components/Card.vue'
import Navigation from '../components/Navigation.vue'

export default {
    name: 'EmotionsView.',
    components: {
        Card,
        Navigation
    },

    setup() {
        const emotionsItems = ref([
            { title: 'Happy', image: 'https://via.placeholder.com/150/FFD700/000000?text=😊' },
            { title: 'Sad', image: 'https://via.placeholder.com/150/4682B4/FFFFFF?text=😢' },
            { title: 'Excited', image: 'https://via.placeholder.com/150/FF4500/FFFFFF?text=🎉' }
        ])

        const addItem = () => {
            emotionsItems.value.push({
                title: `Emotion ${emotionsItems.value.length + 1}`,
                image: 'https://via.placeholder.com/150/CCCCCC/FFFFFF?text=New'
            })
        }

        const removeItem = (index) => {
            if (emotionsItems.value.length > 1) {
                emotionsItems.value.splice(index, 1)
            }
        }

        return {
            emotionsItems,
            addItem,
            removeItem
        }
    }
}