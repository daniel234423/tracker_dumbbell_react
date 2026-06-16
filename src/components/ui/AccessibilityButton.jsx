
import { useContext, useState } from 'react';
import { AccessibilityContext } from '../../context/AccessibilityContext';
import { Button } from './button';
import { Sun, Moon } from 'lucide-react';
import { FaUniversalAccess } from 'react-icons/fa';
const AccessibilityButton = () => {
    const { theme, toggleTheme, fontSize, setFontSize } = useContext(AccessibilityContext);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <Button variant="outline" size="icon" onClick={() => setIsOpen(!isOpen)}>
                <FaUniversalAccess className="h-6 w-6 text-blue-500" />
            </Button>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border rounded-md shadow-lg">
                    <div className="p-2">
                        <div className="flex items-center justify-between">
                            <span>Tema</span>
                            <div className="flex gap-1">
                                <Button variant="outline" size="icon" onClick={() => theme !== 'light' && toggleTheme()}>
                                    <Sun className="h-5 w-5" />
                                </Button>
                                <Button variant="outline" size="icon" onClick={() => theme !== 'dark' && toggleTheme()}>
                                    <Moon className="h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                        <div className="mt-2">
                            <label htmlFor="fontSize" className="block text-sm font-medium">
                                Tamaño de letra
                            </label>
                            <input
                                type="range"
                                id="fontSize"
                                min="12"
                                max="24"
                                value={fontSize}
                                onChange={(e) => setFontSize(parseInt(e.target.value, 10))}
                                className="w-full"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AccessibilityButton;
