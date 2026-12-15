import { type RefObject, useEffect, useRef, useState } from "react";

interface ReturnValue {
  isOpen: boolean;
  ref: RefObject<HTMLDivElement | null>;
  close: () => void;
  toggle: () => void;
}

export const useDisclosure = (): ReturnValue => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handler = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
  };

  const toggle = () => {
    setIsOpen((previousState) => !previousState);
  };

  return { isOpen, ref, close, toggle };
};
