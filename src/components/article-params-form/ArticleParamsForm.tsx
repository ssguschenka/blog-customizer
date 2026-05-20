import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';
import {
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	ArticleStateType,
	defaultArticleState,
	OptionType,
} from 'src/constants/articleProps';
import clsx from 'clsx';

import styles from './ArticleParamsForm.module.scss';
import { useState, useRef, useEffect } from 'react';

type Props = {
	appliedState: ArticleStateType;
	setAppliedState: React.Dispatch<React.SetStateAction<ArticleStateType>>;
};

export const ArticleParamsForm = (props: Props) => {
	const { appliedState, setAppliedState } = props;

	//состояние формы в которое передаем все стили родителя
	//для дефолтных значений при отрисовки страницы
	const [formState, setFormState] = useState(appliedState);

	//состояние формы для открытия и закрытия ее
	const [isFormOpen, setIsFormOpen] = useState(false);

	//ссылка на контейнер для клика вне кнопки и закрытия формы
	const rootRef = useRef<HTMLDivElement>(null);

	//Сохранение состояний формы при клике на кнопку применить
	//передача сохраненных значений родителю
	const handleSubmit = () => {
		setAppliedState(formState);
	};

	//установка дефолтных состояний при сбросе настроек
	//устанавливаем для полей формы и для всей страницы
	const handlerReset = () => {
		setFormState(defaultArticleState);
		setAppliedState(defaultArticleState);
	};

	//Открыте/закрытие формы
	const toggleMenu = () => {
		setIsFormOpen((prev) => !prev);
	};

	//клик вне кнопки для закрытия формы
	useEffect(() => {
		if (!isFormOpen) {
			return;
		}

		//клик мышкой
		const handleClickOutside = (event: MouseEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) {
				setIsFormOpen(false);
			}
		};

		// нажатие по Escape
		const handleKeyDown = (event: KeyboardEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) {
				setIsFormOpen(false);
			}
		};

		window.addEventListener('mousedown', handleClickOutside);
		window.addEventListener('keydown', handleKeyDown);

		//убираеи обработчики при размонтировании
		return () => {
			window.removeEventListener('mousedown', handleClickOutside);
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, [isFormOpen]);

	//общая функция для установки выбранного значения в настройках формы
	const updateFormField =
		(field: keyof ArticleStateType) => (value: OptionType) =>
			setFormState((prev) => ({ ...prev, [field]: value }));

	return (
		<>
			<ArrowButton isOpen={isFormOpen} onClick={toggleMenu} />
			<aside
				ref={rootRef}
				className={clsx(styles.container, {
					[styles.container_open]: isFormOpen,
				})}>
				<form className={styles.form}>
					<Text as='h2' size={31} weight={800} uppercase>
						Задайте параметры
					</Text>
					<Select
						selected={formState.fontFamilyOption}
						options={fontFamilyOptions}
						title='шрифт'
						onChange={updateFormField('fontFamilyOption')}></Select>
					<RadioGroup
						selected={formState.fontSizeOption}
						options={fontSizeOptions}
						title='размер шрифта'
						onChange={updateFormField('fontSizeOption')}
						name='font-size'></RadioGroup>
					<Select
						selected={formState.fontColor}
						options={fontColors}
						title={'цвет шрифта'}
						onChange={updateFormField('fontColor')}></Select>
					<Separator />
					<Select
						selected={formState.backgroundColor}
						options={backgroundColors}
						title='цвет фона'
						onChange={updateFormField('backgroundColor')}></Select>
					<Select
						selected={formState.contentWidth}
						options={contentWidthArr}
						title='ширина контента'
						onChange={updateFormField('contentWidth')}></Select>
					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={handlerReset}
						/>
						<Button
							title='Применить'
							htmlType='button'
							type='apply'
							onClick={handleSubmit}
						/>
					</div>
				</form>
			</aside>
		</>
	);
};
