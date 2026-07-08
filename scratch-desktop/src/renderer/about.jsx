import React from 'react';
const {shell} = window.require('electron');
import packageJson from '../../package.json';

import logo from '../icon/ScratchDesktop.svg';
import styles from './about.css';

const AboutElement = () => (
    <div className={styles.aboutBox}>
        <div>
            <img
                alt={`${packageJson.productName} icon`}
                src={logo}
                className={styles.aboutLogo}
            />
        </div>

        <div className={styles.aboutText}>
            <h2>Scratch for Ubuntu</h2>

            <p>
                <strong>Version</strong> {packageJson.version}
            </p>

            <table className={styles.aboutDetails}>
                <tbody>
                    {['Electron', 'Chrome', 'Node'].map(component => {
                        const componentVersion =
                            process.versions[component.toLowerCase()];

                        return (
                            <tr key={component}>
                                <td>{component}</td>
                                <td>{componentVersion}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            <hr />

            <h3>Ubuntu Edition</h3>

            <table className={styles.aboutDetails}>
                <tbody>
                    <tr>
                        <td>Platform</td>
                        <td>Ubuntu Linux</td>
                    </tr>

                    <tr>
                        <td>Tested on</td>
                        <td>Ubuntu 26.04 LTS GNOME 50.1 Wayland</td>
                    </tr>

                    <tr>
                        <td>Built by</td>
                        <td>Vàng Văn Quyn</td>
                    </tr>

                    <tr>
                        <td>Build date</td>
                        <td>08/07/2026</td>
                    </tr>

                    <tr>
                        <td>Website</td>
                        <td>
                        <a href="#"onClick={e => {e.preventDefault(); shell.openExternal('https://vnoj.io.vn');}}>https://vnoj.io.vn</a>
                        </td>
                    </tr>

                    <tr>
                        <td>Mobile</td>
                        <td>035 884 1088</td>
                    </tr>
                </tbody>
            </table>

            <hr />

            <p>
                <strong>Ubuntu Build, Packaging and Customization</strong>
            </p>

            <p>by Vàng Văn Quyn</p>

            <p>
                Based on Scratch Desktop {packageJson.version}
            </p>

            <p>
                Original Project © Scratch Foundation
            </p>
        </div>
    </div>
);

export default <AboutElement />;
