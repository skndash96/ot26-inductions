import * as React from "react"

export default function Pencil({
  name,
  ...props
}: {
  name: string,
  width?: number,
  height?: number
}) {
  return (
    <div className="relative">
      <SvgComponent {...props} />
      <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        {name}
      </span>
    </div>
  )
}

const SvgComponent = (props: {
  width: number | undefined,
  height: number | undefined
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={658}
    height={94}
    fill="none"
    {...props}
  >
    <path
      stroke="#6C6C58"
      strokeLinejoin="round"
      d="M529.062 47.125V1H125.188L107.75 18.438v28.687"
    />
    <path
      stroke="#6C6C58"
      strokeLinejoin="round"
      d="M529.062 1H125.188v11.25h403.874V1ZM529.062 15.625H125.188V19h403.874v-3.375ZM529.062 47.125V93.25H125.188L107.75 75.812V47.126"
    />
    <path
      stroke="#6C6C58"
      strokeLinejoin="round"
      d="M125.188 47.125V93.25L107.75 75.812V47.126M125.188 47.125V1L107.75 18.438v28.687"
    />
    <path
      stroke="#6C6C58"
      strokeLinejoin="round"
      d="M125.188 1 107.75 18.438v18L125.188 19V1ZM62.188 34.75H33.5v3.938h28.688l45.562-11.25V23.5L62.187 34.75Z"
    />
    <path
      stroke="#6C6C58"
      strokeLinejoin="round"
      d="M62.188 29.688H35.75a2.25 2.25 0 0 0-2.25 2.25v2.812h28.688L107.75 23.5v-5.063l-45.563 11.25Z"
    />
    <path
      stroke="#6C6C58"
      strokeLinejoin="round"
      d="M62.188 38.688H33.5v4.5h28.688l45.562-11.25v-4.5l-45.563 11.25Z"
    />
    <path
      stroke="#6C6C58"
      strokeLinejoin="round"
      d="M107.75 47.125V18.437l-45.563 11.25H35.75a2.25 2.25 0 0 0-2.25 2.25v15.188"
    />
    <path
      stroke="#6C6C58"
      strokeLinejoin="round"
      d="M107.75 47.125v28.688l-45.563-11.25H35.75a2.25 2.25 0 0 1-2.25-2.25V47.124"
    />
    <path stroke="#6C6C58" d="M21.125 56.688 2 38.688h31.5v18H21.125Z" />
    <path
      stroke="#6C6C58"
      strokeLinejoin="round"
      d="M529.062 75.25H125.188v9h403.874v-9ZM62.188 60.625H33.5v-3.938h28.688l45.562 11.25v3.938l-45.563-11.25Z"
    />
    <path
      stroke="#6C6C58"
      d="M529.062 1h119.251a9 9 0 0 1 8.999 9v74.25a9 9 0 0 1-9 9h-119.25V1Z"
    />
    <path
      stroke="#6C6C58"
      d="M657.312 23.5v47.25H472.813a4.5 4.5 0 0 1-4.501-4.5V28a4.5 4.5 0 0 1 4.501-4.5h184.499Z"
    />
    <path
      stroke="#6C6C58"
      strokeLinejoin="round"
      d="M529.062 47.125H33.5M529.062 19.563h128.25V23.5h-128.25v-3.938ZM529.062 70.75h128.25v3.375h-128.25V70.75Z"
    />
  </svg>
)
