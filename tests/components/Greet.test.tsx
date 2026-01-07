import React from 'react'
import { it, expect, describe } from 'vitest'
import {render, screen} from '@testing-library/react'
import Greet from '../../src/components/ui/Greet'

describe("Greet", () => {
    it('should render hello with name when name is provided', () => {
        render(<Greet name="Vinoth" />);

        const heading = screen.getByRole('heading');
        expect(heading).toBeInTheDocument()
        expect(heading).toHaveTextContent(/vinoth/i)
    })

    it('should render button when name is not provided', () => {
        render(<Greet />);

        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument()
        expect(button).toHaveTextContent(/login/i)
    })


})