import React, { useState, useEffect } from 'react';
import TextComponent from './TextComponent';
import './TextComponentsPage.css';

const TextComponentsPage = () => {
  const [components, setComponents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const mockData = [
      {
        header: "Заголовок 1",
        options: ["элемент списка 1", "элемент списка 2", "элемент списка 3"],
        text: "Текст описания 1. Это более длинный текст, который демонстрирует, как компонент адаптируется к разному объему содержимого."
      },
      {
        header: "Заголовок 2",
        options: ["пункт первый", "пункт второй", "пункт третий", "пункт четвертый", "пункт пятый"],
        text: "Короткий текст"
      },
      {
        header: "Заголовок 3",
        options: ["вариант А", "вариант Б"],
        text: "Очень длинный текст описания 3. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      },
      {
        header: "Заголовок 4",
        options: ["элемент 1", "элемент 2", "элемент 3", "элемент 4", "элемент 5", "элемент 6"],
        text: "Средний текст описания."
      }
    ];

    setTimeout(() => {
      setComponents(mockData);
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) {
    return <div className="loading">Загрузка компонентов...</div>;
  }

  return (
    <div className="text-components-page">
      <h1>Текстовые компоненты</h1>
      <div className="text-components-grid">
        {components.map((component, index) => (
          <TextComponent
            key={index}
            header={component.header}
            options={component.options}
            text={component.text}
          />
        ))}
      </div>
    </div>
  );
};

export default TextComponentsPage;
