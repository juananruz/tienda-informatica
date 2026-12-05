import * as React from 'react'

const SinAnimacion = ({ children }) => children

export const ViewTransition =
    React.ViewTransition ??
    React.unstable_ViewTransition ??
    SinAnimacion
