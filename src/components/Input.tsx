import { Input as HInput } from '@heroui/react';
import { Eye, EyeOff } from 'lucide-react';
import { useState, type InputHTMLAttributes } from 'react';
import { sanitizeText } from '@utils/sanitize';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = ({ label, error, onChange, type, value, ...props }: InputProps) => {
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isPassword) e.target.value = sanitizeText(e.target.value);
    onChange?.(e);
  };

  return (
    <HInput
      label={label}
      type={isPassword && visible ? 'text' : (type ?? 'text')}
      variant="bordered"
      labelPlacement="outside"
      isInvalid={!!error}
      errorMessage={error}
      value={value as string ?? ''}
      onChange={handleChange}
      endContent={isPassword && (
        <button type="button" className="text-default-400 hover:text-foreground transition-colors" onClick={() => setVisible(v => !v)} tabIndex={-1}>
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}
      {...(props as any)}
    />
  );
};
