import React from 'react'
import Icon from '../../UI/Icons'
import Container from '../../../Features/Landing/component/Container'

const Footer = () => {
  return (
    <Container>
      <footer className="py-[32px] flex items-center justify-between gap-[20px] text-[#8a98a7] text-[14px] max-[600px]:py-[25px] max-[600px]:grid max-[600px]:grid-cols-1">
        <div className="font-display inline-flex items-center gap-[10px] font-extrabold text-[16px] tracking-[-0.6px] text-[var(--navy)]">
          <span className="w-[30px] h-[30px] rounded-[9px] bg-[var(--navy)] text-white grid place-items-center">
            <Icon name="Boxes" />
          </span>
          <span>
            ILOS
            <small className="block font-sans font-bold text-[14px] tracking-[1.2px] text-[#8795a5] mt-[1px]">
              INTELLIGENT LOGISTICS
            </small>
          </span>
        </div>
        <p className="m-0">
          One connected operating system for modern logistics.
        </p>
        <span>
          © {new Date().getFullYear()} ILOS. Product concept & frontend
          prototype.
        </span>
      </footer>
    </Container>
  )
}

export default Footer