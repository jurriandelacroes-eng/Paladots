import { ref } from 'vue'
import Card from '../components/Card.vue'

export default {
  name: 'EmotionsView',
  components: {
    Card
  },

  setup() {
    // SECTIONS data structure
    const sections = ref([
      {
        id: 1,
        name: 'Feelings',
        validationCode: 'SEC001',
        cards: [
          { 
            id: 1,
            title: 'Happy', 
            image: '',
            validationCode: 'EMO001'
          },
          { 
            id: 2,
            title: 'Sad', 
            image: '',
            validationCode: 'EMO002'
          },
          { 
            id: 3,
            title: 'Excited', 
            image: '',
            validationCode: 'EMO003'
          }
        ]
      }
    ])

    // Track which section we're adding cards to
    const activeSectionId = ref(1)

    // Modal states
    const showAddSectionModal = ref(false)
    const showAddCardModal = ref(false)

    // New section form
    const newSection = ref({
      name: '',
      validationCode: ''
    })

    // New card form
    const newCard = ref({
      name: '',
      validationCode: '',
      image: ''
    })

    // ADD NEW SECTION
    const addSection = () => {
      if (newSection.value.name.trim()) {
        const newId = sections.value.length + 1
        sections.value.push({
          id: newId,
          name: newSection.value.name,
          validationCode: newSection.value.validationCode || `SEC${newId}`,
          cards: []
        })
        
        newSection.value = { name: '', validationCode: '' }
        showAddSectionModal.value = false
      }
    }

    // Add new card to active section
    const addCard = () => {
      if (newCard.value.name.trim()) {
        const section = sections.value.find(s => s.id === activeSectionId.value)
        if (section) {
          const newCardId = section.cards.length + 1
          section.cards.push({
            id: newCardId,
            title: newCard.value.name,
            image: newCard.value.image || '',
            validationCode: newCard.value.validationCode || `EMO${newCardId}`
          })
        }
        
        newCard.value = { name: '', validationCode: '', image: '' }
        showAddCardModal.value = false
      }
    }

    // Remove card from section
    const removeCard = (sectionId, cardIndex) => {
      const section = sections.value.find(s => s.id === sectionId)
      if (section && section.cards.length > 1) {
        section.cards.splice(cardIndex, 1)
      }
    }

    // Set active section when opening add card modal
    const openAddCardModal = (sectionId) => {
      activeSectionId.value = sectionId
      showAddCardModal.value = true
    }

    return {
      sections,
      activeSectionId,
      showAddSectionModal,
      showAddCardModal,
      newSection,
      newCard,
      addSection,
      addCard,
      removeCard,
      openAddCardModal
    }
  }
}