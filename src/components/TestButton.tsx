interface FormButtonProps {
    buttonColor?: string,
    title: string
}

export default function FormButton({buttonColor, title}: FormButtonProps)
{
    return <>
        <button data-testid='button' style={{color:  (buttonColor) ? buttonColor : '#135846'}}>{title}</button>
    </>
}
