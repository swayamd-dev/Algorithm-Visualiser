import { useState } from 'react'
import { ArrayVisualiser } from '../../components/ArrayVisualiser'

export const QuickSortPage = () => {
    const [array, setArray] = useState([64,34,25,12,22,11,90])
    const [isRunning, setIsRunning] = useState(false)
    const [comparingIndices, setComparingIndices] = useState([])
    const [finalizedIndices, setFinalizedIndices] = useState([])
    const [currentStep, setCurrentStep] = useState('')
    const [message, setMessage] = useState('')

    const [explanationHistory, setExplanationHistory] = useState([])
    const [originalArray, setOriginalArray] = useState([])


    const generateRandomArray = () => {
        const newArray  = Array.from({length: 12}, () => Math.floor(Math.random() * 80) + 10)
        setArray(newArray)
        
    }

    const rest 

}