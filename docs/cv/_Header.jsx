import Tag from '../../src/components/Tag'
import img from '../public/mobei12.png'
const Header = () => {
    return (
        <div className='cv-header rp-not-doc'>
            <div className='cv-header__avatar'>
                <img src={img} alt="mobei" width="140" height="140"/>
            </div>
            <div className='cv-header__body'>
                <h1 className='cv-header__name'>漠北</h1>
                <p className='cv-header__role'>AI Agent 前端架构 · 全栈开发工程师</p>
                <p className='cv-header__intro'>10 年前端 / 全栈经验，近一年在 Zenflux 负责 AI Agent 平台前端架构。多次担任前端负责人 / 技术经理，擅长技术选型、任务拆解和团队规范建设。</p>
                <ul className='cv-header__list'>
                    <li><Tag tag='Info' />：蒋军晖/男</li>
                    <li><Tag tag='Email' />：mobeigege@icloud.com</li>
                    <li><Tag tag='WeChat' />：DEBUG__LIFE</li>
                </ul>
            </div>
        </div>
    )
}
export default Header
