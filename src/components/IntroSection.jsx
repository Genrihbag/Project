import React from 'react'

const createEl = React.createElement
export default function IntroSection() {
    return createEl('section', null, [createEl('h1', {
        className: 'centered',
        key: 1
    }, 'Result University'), createEl('h3', {
        className: 'centered',
        style: {color: '#666'},
        key: 2
    }, 'Университет frontend-разработки, который насыщает IT-сферу квалифицированными программистами'),])
}