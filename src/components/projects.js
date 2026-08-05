import { Link, useLocation } from "react-router-dom";
import React, {useEffect, useState, useRef} from 'react';
import { useMediaQuery } from 'react-responsive';
import "./../App.css";
import { ButtonBase, Typography } from "@mui/material";
import NightSkyEmblaCarousel from './carousel/NightSkyEmblaCarousel'
import PhotographyEmblaCarousel from './carousel/PhotographyEmblaCarousel'

import dataviz from "./../assets/greenline.jpg";
import snax from "./../assets/snaxbackground.png";
import songpong from "./../assets/songpong.png";
import battleship from "./../assets/battleshipbackground.png";
import maze from "./../assets/mazebackground.png";
import sudoku from "./../assets/sudokubackground.png";
import markov from "./../assets/markov.png";
import tda from "./../assets/tda.png";
import culturalatlas from "./../assets/culturalatlas.png";
import haydenheights from "./../assets/haydenheights.jpg";
import fractionalderivatives from "./../assets/fractionalderivatives.png";

import DevelopmentOrDisplacement from './projects/developmentordisplacement';
import SongPong from './projects/songpong';
import Snax from './projects/snax';
import SudokuSolver from './projects/sudokusolver';
import MazeGenerator from './projects/mazegenerator';
import Battleship from './projects/battleship';
import GraphTheory from './projects/graphtheory';
import Topology from './projects/topology';
import CulturalAtlas from './projects/culturalatlas';
import HaydenHeights from "./projects/haydenheights";
import FractionalDerivatives from "./projects/fractionalderivatives";

const Projects = ({page}) => {
    const isSmallScreen = useMediaQuery({ maxWidth: 670 });

    return <div style={{height: "auto", width: isSmallScreen ? "80%" : "100%", position: "relative", backgroundPosition: "center", zIndex: 0, flexWrap: "nowrap", justifyContent: "space-between"}}>
      <div id="page" style={{marginLeft: isSmallScreen ? "-8%" : "0px", fontSize: isSmallScreen ? "30px" : "40px"}}>
        <Link to="/">
        </Link>
        {page}
      </div>
      <div className="tree" style={{marginLeft: isSmallScreen ? "4%" : "24px"}}>
        <ul>
        <li>
            <a style={{width: "100%", cursor: "default", marginBottom: "32px"}}>
            <h1 style={{fontSize: isSmallScreen ? "14px" : "28px"}}>\non-math projects</h1>
            <p style={{width: "100%", textAlign: "justify", paddingLeft: "8%", paddingRight: "8%", fontSize: isSmallScreen ? "12px" : "16px"}}>While math is my main pursuit, I have also spent time on projects that are non-math related. From programming projects stemming from my high school computer science classes to map-related projects that stemmed from my time as a geospatial science minor in undergrad, here you can find some of my past non-math projects (along with some math ones sprinkled in).</p>
            <div class="uk-container" style={{cursor: "default"}}>
            <div className="uk-child-width-1-3@m uk-grid uk-grid-small" data-uk-grid uk-scrollspy="cls: uk-animation-slide-bottom; target: .uk-card-large; delay: 100; repeat: false" style={{cursor: "default"}}>
                <div>
                    <ButtonBase component="div" sx={{'& .MuiTouchRipple-child': {backgroundColor: '#F0B6D5',},}} class="uk-card-large" data-uk-toggle="target: #modal-waveequation" style={{backgroundImage: `url(${fractionalderivatives})`, borderRadius: 9, padding: 0}}>
                        <div class="uk-card-secondary uk-card-body" style={{textAlign: "left", paddingLeft: 32, paddingTop: 32, height: "250px", backdropFilter: "blur(2px) brightness(100%)"}}>
                            <h3 class="uk-card-title" style={{color: "#ebebeb", fontSize: isSmallScreen ? "16px" : "20px"}}>Fractional Derivatives and the Fractional Wave Equation</h3>
                            
                            <div class="uk-grid" style={{justifyContent: "space-between"}}>
                                <p style={{display: "inline-block", color: "#cecece", fontSize: isSmallScreen ? "12px" : "16px"}}>An application of fractional derivatives to the wave equation</p>
                                <div class="uk-card-badge uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1, paddingLeft: 8, marginTop: -16, marginRight: -16}}>Math</div>
                                <p class="hover-text" style={{position: "absolute", paddingRight: 32, fontSize: isSmallScreen ? "10px" : "14px", marginBottom: -16, color: "#cecece", verticalAlign: "bottom"}}>Read more <span class="uk-margin-small-right" style={{marginTop: -4, marginLeft: -2}} uk-icon="chevron-right"></span></p>
                            </div>
                        </div>
                    </ButtonBase>
                    <div id="modal-waveequation" class="uk-modal-container" data-uk-modal>
                            <div className="uk-modal-dialog uk-modal-body">
                                <button class="uk-modal-close-default" type="button" uk-close uk-icon="close"></button>
                                <h2 className="uk-modal-title" style={{color: "#F0B6D5", marginBottom: 0}}>Minnesota in Mosaic</h2>
                                <h3 style={{marginTop: 0, marginBottom: 0, color: "#7c7788", fontSize: isSmallScreen ? "16px" : "20px"}}>Fractional Derivatives and the Fractional Wave Equation</h3>
                                <h4 style={{marginTop: 0, marginBottom: 8, color: "#7c7788"}}>September 2024 - December 2024</h4>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Python</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Mathematica</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>PDEs</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Finite Difference Methods</span>
                                <FractionalDerivatives/>
                            </div>
                    </div>
                </div>
                <div>
                    <ButtonBase component="div" sx={{'& .MuiTouchRipple-child': {backgroundColor: '#F0B6D5',},}} class="uk-card-large" data-uk-toggle="target: #modal-culturalatlas" style={{backgroundImage: `url(${culturalatlas})`, borderRadius: 9, padding: 0}}>
                        <div class="uk-card-secondary uk-card-body" style={{textAlign: "left", paddingLeft: 32, paddingTop: 32, height: "250px", backdropFilter: "blur(2px) brightness(100%)"}}>
                            <h3 class="uk-card-title" style={{color: "#ebebeb", fontSize: isSmallScreen ? "16px" : "20px"}}>Minnesota in Mosaic</h3>
                            
                            <div class="uk-grid" style={{justifyContent: "space-between"}}>
                                <p style={{display: "inline-block", color: "#cecece", fontSize: isSmallScreen ? "12px" : "16px"}}>A Cultural Atlas of Minnesota</p>
                                <div class="uk-card-badge uk-label" style={{backgroundColor: "#fbc098c0", color: "#585858", fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1, paddingLeft: 8, marginTop: -16, marginRight: -16}}>Geography</div>
                                <p class="hover-text" style={{position: "absolute", paddingRight: 32, fontSize: isSmallScreen ? "10px" : "14px", marginBottom: -16, color: "#cecece", verticalAlign: "bottom"}}>Read more <span class="uk-margin-small-right" style={{marginTop: -4, marginLeft: -2}} uk-icon="chevron-right"></span></p>
                            </div>
                        </div>
                    </ButtonBase>
                    <div id="modal-culturalatlas" class="uk-modal-container" data-uk-modal>
                            <div className="uk-modal-dialog uk-modal-body">
                                <button class="uk-modal-close-default" type="button" uk-close uk-icon="close"></button>
                                <h2 className="uk-modal-title" style={{color: "#F0B6D5", marginBottom: 0}}>Minnesota in Mosaic</h2>
                                <h3 style={{marginTop: 0, marginBottom: 0, color: "#7c7788", fontSize: isSmallScreen ? "16px" : "20px"}}>A Cultural Atlas of Minnesota</h3>
                                <h4 style={{marginTop: 0, marginBottom: 8, color: "#7c7788"}}>January 2025 - May 2025</h4>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Adobe Illustrator</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>ArcGIS</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Graphic Design</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Cartography</span>
                                <CulturalAtlas/>
                            </div>
                    </div>
                </div>
                <div>
                    <ButtonBase component="div" sx={{'& .MuiTouchRipple-child': {backgroundColor: '#F0B6D5',},}} class="uk-card-large" data-uk-toggle="target: #modal-haydenheights" style={{backgroundImage: `url(${haydenheights})`, borderRadius: 9, padding: 0}}>
                        <div class="uk-card-secondary uk-card-body" style={{textAlign: "left", paddingLeft: 32, paddingTop: 32, height: "250px", backdropFilter: "blur(2px) brightness(100%)"}}>
                            <h3 class="uk-card-title" style={{color: "#ebebeb", fontSize: isSmallScreen ? "16px" : "20px"}}>Archiving the Future: Hayden Heights</h3>
                            
                            <div class="uk-grid" style={{justifyContent: "space-between"}}>
                                <p style={{display: "inline-block", color: "#cecece", fontSize: isSmallScreen ? "12px" : "16px"}}>Understanding the present and future of the Hayden Heights Public Library</p>
                                <div class="uk-card-badge uk-label" style={{backgroundColor: "#fbc098c0", color: "#585858", fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1, paddingLeft: 8, marginTop: -16, marginRight: -16}}>Geography</div>
                                <p class="hover-text" style={{position: "absolute", paddingRight: 32, fontSize: isSmallScreen ? "10px" : "14px", marginBottom: -16, color: "#cecece", verticalAlign: "bottom"}}>Read more <span class="uk-margin-small-right" style={{marginTop: -4, marginLeft: -2}} uk-icon="chevron-right"></span></p>
                            </div>
                        </div>
                    </ButtonBase>
                    <div id="modal-haydenheights" class="uk-modal-container" data-uk-modal>
                            <div className="uk-modal-dialog uk-modal-body">
                                <button class="uk-modal-close-default" type="button" uk-close uk-icon="close"></button>
                                <h2 className="uk-modal-title" style={{color: "#F0B6D5", marginBottom: 0}}>Archiving the Future: Hayden Heights</h2>
                                <h3 style={{marginTop: 0, marginBottom: 0, color: "#7c7788", fontSize: isSmallScreen ? "16px" : "20px"}}>Understanding the present and future of the Hayden Heights Public Library</h3>
                                <h4 style={{marginTop: 0, marginBottom: 8, color: "#7c7788"}}>January 2024 - May 2024</h4>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>ArcGIS</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>StoryMaps</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>GIS Consulting</span>
                                <HaydenHeights/>
                            </div>
                    </div>
                </div>
                <div>
                    <ButtonBase component="div" sx={{'& .MuiTouchRipple-child': {backgroundColor: '#F0B6D5',},}} class="uk-card-large" data-uk-toggle="target: #modal-tda" style={{backgroundImage: `url(${tda})`, borderRadius: 9, padding: 0}}>
                        <div class="uk-card-secondary uk-card-body" style={{textAlign: "left", paddingLeft: 32, paddingTop: 32, height: "250px", backdropFilter: "blur(2px) brightness(100%)"}}>
                            <h3 class="uk-card-title" style={{color: "#ebebeb", fontSize: isSmallScreen ? "16px" : "20px"}}>The Shape of United States Segregation</h3>
                            
                            <div class="uk-grid" style={{justifyContent: "space-between"}}>
                                <p style={{display: "inline-block", color: "#cecece", fontSize: isSmallScreen ? "12px" : "16px"}}>Using Persistent Homology to Study the Shape of Racial Segregation in United States Cities</p>
                                <div class="uk-card-badge uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1, paddingLeft: 8, marginTop: -16, marginRight: -16}}>Math</div>
                                <p class="hover-text" style={{position: "absolute", paddingRight: 32, fontSize: isSmallScreen ? "10px" : "14px", marginBottom: -16, color: "#cecece", verticalAlign: "bottom"}}>Read more <span class="uk-margin-small-right" style={{marginTop: -4, marginLeft: -2}} uk-icon="chevron-right"></span></p>
                            </div>
                        </div>
                    </ButtonBase>
                    <div id="modal-tda" class="uk-modal-container" data-uk-modal>
                            <div className="uk-modal-dialog uk-modal-body">
                                <button class="uk-modal-close-default" type="button" uk-close uk-icon="close"></button>
                                <h2 className="uk-modal-title" style={{color: "#F0B6D5", marginBottom: 0}}>The Shape of United States Segregation</h2>
                                <h3 style={{marginTop: 0, marginBottom: 0, color: "#7c7788", fontSize: isSmallScreen ? "16px" : "20px"}}>Using Persistent Homology to Study the Shape of Racial Segregation in United States Cities</h3>
                                <h4 style={{marginTop: 0, marginBottom: 8, color: "#7c7788"}}>March 2023 - Present</h4>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Python</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>ArcGIS</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Topological Data Analysis</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Computational Mathematics</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Math Research</span>
                                <Topology/>
                            </div>
                    </div>
                </div>
                <div>
                    <ButtonBase component="div" sx={{'& .MuiTouchRipple-child': {backgroundColor: '#F0B6D5',},}} class="uk-card-large" data-uk-toggle="target: #modal-development" style={{backgroundImage: `url(${dataviz})`, borderRadius: 9, padding: 0}}>
                        <div class="uk-card-secondary uk-card-body" style={{textAlign: "left", paddingLeft: 32, paddingTop: 32, height: "250px", backdropFilter: "blur(2px) brightness(100%)"}}>
                            <h3 class="uk-card-title" style={{color: "#ebebeb", fontSize: isSmallScreen ? "16px" : "20px"}}>Development or Displacement?</h3>
                            
                            <div class="uk-grid" style={{justifyContent: "space-between"}}>
                                <p style={{display: "inline-block", color: "#cecece", fontSize: isSmallScreen ? "12px" : "16px"}}>Exploring Factors of Gentrification and Demographic Changes in Saint Paul, Minnesota</p>
                                <div class="uk-card-badge uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1, paddingLeft: 8, marginTop: -16, marginRight: -16}}>Comp Sci</div>
                                <p class="hover-text" style={{position: "absolute", paddingRight: 32, fontSize: isSmallScreen ? "10px" : "14px", marginBottom: -16, color: "#cecece", verticalAlign: "bottom"}}>Read more <span class="uk-margin-small-right" style={{marginTop: -4, marginLeft: -2}} uk-icon="chevron-right"></span></p>
                            </div>
                        </div>
                    </ButtonBase>
                    <div id="modal-development" class="uk-modal-container" data-uk-modal>
                            <div className="uk-modal-dialog uk-modal-body">
                                <button class="uk-modal-close-default" type="button" uk-close uk-icon="close"></button>
                                <h2 className="uk-modal-title" style={{color: "#F0B6D5", marginBottom: 0}}>Development or Displacement?</h2>
                                <h3 style={{marginTop: 0, marginBottom: 0, color: "#7c7788", fontSize: isSmallScreen ? "16px" : "20px"}}>Exploring Factors of Gentrification and Demographic Changes in Saint Paul, Minnesota</h3>
                                <h4 style={{marginTop: 0, marginBottom: 8, color: "#7c7788"}}>September 2023 - December 2023</h4>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>JavaScript</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>ReactJS</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>D3.js</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Python</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Data Visualization</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Data Cleaning</span>
                                <DevelopmentOrDisplacement/>
                            </div>
                    </div>
                </div>
                <div>
                    <ButtonBase component="div" sx={{'& .MuiTouchRipple-child': {backgroundColor: '#F0B6D5',},}} class="uk-card-large" data-uk-toggle="target: #modal-markov" style={{backgroundImage: `url(${markov})`, borderRadius: 9, padding: 0}}>
                        <div class="uk-card-secondary uk-card-body" style={{textAlign: "left", paddingLeft: 32, paddingTop: 32, height: "250px", backdropFilter: "blur(2px) brightness(100%)"}}>
                            <h3 class="uk-card-title" style={{color: "#ebebeb", fontSize: isSmallScreen ? "16px" : "20px"}}>Predicting Future Minnesota Inter-Regional Migration</h3>
                            
                            <div class="uk-grid" style={{justifyContent: "space-between"}}>
                                <p style={{display: "inline-block", color: "#cecece", fontSize: isSmallScreen ? "12px" : "16px"}}>Using Markov Chains to Understand Inter-Regional Migration in Minnesota</p>
                                <div class="uk-card-badge uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1, paddingLeft: 8, marginTop: -16, marginRight: -16}}>Math</div>
                                <p class="hover-text" style={{position: "absolute", paddingRight: 32, fontSize: isSmallScreen ? "10px" : "14px", marginBottom: -16, color: "#cecece", verticalAlign: "bottom"}}>Read more <span class="uk-margin-small-right" style={{marginTop: -4, marginLeft: -2}} uk-icon="chevron-right"></span></p>
                            </div>
                        </div>
                    </ButtonBase>
                    <div id="modal-markov" class="uk-modal-container" data-uk-modal>
                            <div className="uk-modal-dialog uk-modal-body">
                                <button class="uk-modal-close-default" type="button" uk-close uk-icon="close"></button>
                                <h2 className="uk-modal-title" style={{color: "#F0B6D5", marginBottom: 0}}>Predicting Future Minnesota Inter-Regional Migration</h2>
                                <h3 style={{marginTop: 0, marginBottom: 0, color: "#7c7788", fontSize: isSmallScreen ? "16px" : "20px"}}>Using Markov Chains to Understand Inter-Regional Migration in Minnesota</h3>
                                <h4 style={{marginTop: 0, marginBottom: 8, color: "#7c7788"}}>November 2022 - December 2022</h4>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>R/RStudio</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>LaTeX</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>ArcGIS</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Markov Chains</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Network Science</span>
                                <GraphTheory/>
                            </div>
                    </div>
                </div>
                <div>
                    <ButtonBase component="div" sx={{'& .MuiTouchRipple-child': {backgroundColor: '#F0B6D5',},}} class="uk-card-large" data-uk-toggle="target: #modal-snax" style={{backgroundImage: `url(${snax})`, borderRadius: 9, padding: 0}}>
                        <div class="uk-card-secondary uk-card-body" style={{textAlign: "left", paddingLeft: 32, paddingTop: 32, height: "250px", backdropFilter: "blur(1px) brightness(80%)"}}>
                            <h3 class="uk-card-title" style={{color: "#ebebeb", fontSize: isSmallScreen ? "16px" : "20px"}}>SNAX</h3>
                            <div class="uk-card-badge uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1, paddingLeft: 8, marginTop: -16, marginRight: -16}}>Comp Sci</div>
                            <div class="uk-grid" style={{justifyContent: "space-between"}}>
                                <p style={{display: "inline-block", color: "#cecece", fontSize: isSmallScreen ? "12px" : "16px"}}>The Social Snacking Platform of the Future</p>
                                <p class="hover-text" style={{position: "absolute", paddingRight: 32, fontSize: isSmallScreen ? "10px" : "14px", marginBottom: -16, color: "#cecece", verticalAlign: "bottom"}}>Read more <span class="uk-margin-small-right" style={{marginTop: -4, marginLeft: -2}} uk-icon="chevron-right"></span></p>
                            </div>
                        </div>
                    </ButtonBase>
                    <div id="modal-snax" class="uk-modal-container" data-uk-modal>
                            <div className="uk-modal-dialog uk-modal-body">
                                <button class="uk-modal-close-default" type="button" uk-close uk-icon="close"></button>
                                <h2 className="uk-modal-title" style={{color: "#F0B6D5", marginBottom: 0}}>SNAX</h2>
                                <h3 style={{marginTop: 0, marginBottom: 0, color: "#7c7788", fontSize: isSmallScreen ? "16px" : "20px"}}>The Social Snacking Platform of the Future</h3>
                                <h4 style={{marginTop: 0, marginBottom: 8, color: "#7c7788"}}>September 2020 - September 2021</h4>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Flutter/Dart</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Firebase</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Sketch</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>App Development</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>UI/UX</span>
                                <Snax/>
                            </div>
                    </div>
                </div>
                <div>
                    <ButtonBase component="div" sx={{'& .MuiTouchRipple-child': {backgroundColor: '#F0B6D5',},}} class="uk-card-large" data-uk-toggle="target: #modal-songpong" style={{backgroundImage: `url(${songpong})`, borderRadius: 9, padding: 0}}>
                        <div class="uk-card-secondary uk-card-body" style={{textAlign: "left", paddingLeft: 32, paddingTop: 32, height: "250px", backdropFilter: "blur(2px) brightness(100%)"}}>
                            <h3 class="uk-card-title" style={{color: "#ebebeb", fontSize: isSmallScreen ? "16px" : "20px"}}>Song Pong</h3>
                            <div class="uk-card-badge uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1, paddingLeft: 8, marginTop: -16, marginRight: -16}}>Comp Sci</div>
                            <div class="uk-grid" style={{justifyContent: "space-between"}}>
                                <p style={{display: "inline-block", color: "#cecece", fontSize: isSmallScreen ? "12px" : "16px"}}>An Interactive Musical Sandbox Experience</p>
                                <p class="hover-text" style={{position: "absolute", paddingRight: 32, fontSize: isSmallScreen ? "10px" : "12px", marginBottom: -16, color: "#cecece", verticalAlign: "bottom"}}>Read more <span class="uk-margin-small-right" style={{marginTop: -4, marginLeft: -2}} uk-icon="chevron-right"></span></p>
                            </div>
                        </div>
                    </ButtonBase>
                    <div id="modal-songpong" class="uk-modal-container" data-uk-modal>
                            <div className="uk-modal-dialog uk-modal-body">
                                <button class="uk-modal-close-default" type="button" uk-close uk-icon="close"></button>
                                <h2 className="uk-modal-title" style={{color: "#F0B6D5", marginBottom: 0}}>Song Pong</h2>
                                <h3 style={{marginTop: 0, marginBottom: 0, color: "#7c7788", fontSize: isSmallScreen ? "16px" : "20px"}}>An Interactive Musical Sandbox Experience</h3>
                                <h4 style={{marginTop: 0, marginBottom: 8, color: "#7c7788"}}>September 2022 - December 2022</h4>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Unity</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>C#</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Game Development</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Project Management</span>
                                <SongPong/>
                            </div>
                    </div>
                </div>
                <div>
                    <ButtonBase component="div" sx={{'& .MuiTouchRipple-child': {backgroundColor: '#F0B6D5',},}} class="uk-card-large" data-uk-toggle="target: #modal-battleship" style={{backgroundImage: `url(${battleship})`, borderRadius: 9, padding: 0}}>
                        <div class="uk-card-secondary uk-card-body" style={{textAlign: "left", paddingLeft: 32, paddingTop: 32, height: "250px", backdropFilter: "blur(1px) brightness(100%)"}}>
                            <h3 class="uk-card-title" style={{color: "#ebebeb", fontSize: isSmallScreen ? "16px" : "20px"}}>Battleship Better</h3>
                            <div class="uk-card-badge uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1, paddingLeft: 8, marginTop: -16, marginRight: -16}}>Comp Sci</div>
                            <div class="uk-grid" style={{justifyContent: "space-between"}}>
                                <p style={{display: "inline-block", color: "#cecece", fontSize: isSmallScreen ? "12px" : "16px"}}>An Interactive Battleship Algorithm to Play Battleship Better</p>
                                <p class="hover-text" style={{position: "absolute", paddingRight: 32, fontSize: isSmallScreen ? "10px" : "14px", marginBottom: -16, color: "#cecece", verticalAlign: "bottom"}}>Read more <span class="uk-margin-small-right" style={{marginTop: -4, marginLeft: -2}} uk-icon="chevron-right"></span></p>
                            </div>
                        </div>
                    </ButtonBase>
                    <div id="modal-battleship" class="uk-modal-container" data-uk-modal>
                            <div className="uk-modal-dialog uk-modal-body">
                                <button class="uk-modal-close-default" type="button" uk-close uk-icon="close"></button>
                                <h2 className="uk-modal-title" style={{color: "#F0B6D5", marginBottom: 0}}>Battleship Better</h2>
                                <h3 style={{marginTop: 0, marginBottom: 0, color: "#7c7788", fontSize: isSmallScreen ? "16px" : "20px"}}>An Interactive Battleship Algorithm to Play Battleship Better</h3>
                                <h4 style={{marginTop: 0, marginBottom: 8, color: "#7c7788"}}>March 2021 - Present</h4>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>ReactJS</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Python</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>JavaScript</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Algorithm Design</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>UI/UX</span>
                                <Battleship/>
                            </div>
                    </div>
                </div>
                <div>
                    <ButtonBase component="div" sx={{'& .MuiTouchRipple-child': {backgroundColor: '#F0B6D5',},}} class="uk-card-large" data-uk-toggle="target: #modal-maze" style={{backgroundImage: `url(${maze})`, borderRadius: 9, padding: 0}}>
                        <div class="uk-card-secondary uk-card-body" style={{textAlign: "left", paddingLeft: 32, paddingTop: 32, height: "250px", backdropFilter: "blur(1px) brightness(100%)"}}>
                            <h3 class="uk-card-title" style={{color: "#ebebeb", fontSize: isSmallScreen ? "16px" : "20px"}}>Marvelous Maze Maker</h3>
                            <div class="uk-card-badge uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1, paddingLeft: 8, marginTop: -16, marginRight: -16}}>Comp Sci</div>
                            <div class="uk-grid" style={{justifyContent: "space-between"}}>
                                <p style={{display: "inline-block", color: "#cecece", fontSize: isSmallScreen ? "12px" : "16px"}}>The Recursive Wall-Breaking Maze Generator</p>
                                <p class="hover-text" style={{position: "absolute", paddingRight: 32, fontSize: isSmallScreen ? "10px" : "14px", marginBottom: -16, color: "#cecece", verticalAlign: "bottom"}}>Read more <span class="uk-margin-small-right" style={{marginTop: -4, marginLeft: -2}} uk-icon="chevron-right"></span></p>
                            </div>
                        </div>
                    </ButtonBase>
                    <div id="modal-maze" class="uk-modal-container" data-uk-modal>
                            <div className="uk-modal-dialog uk-modal-body">
                                <button class="uk-modal-close-default" type="button" uk-close uk-icon="close"></button>
                                <h2 className="uk-modal-title" style={{color: "#F0B6D5", marginBottom: 0}}>Marvelous Maze Maker</h2>
                                <h3 style={{marginTop: 0, marginBottom: 0, color: "#7c7788", fontSize: isSmallScreen ? "16px" : "20px"}}>The Recursive Wall-Breaking Maze Generator</h3>
                                <h4 style={{marginTop: 0, marginBottom: 8, color: "#7c7788"}}>April 2019 - May 2019</h4>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>C++</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>SFML</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Algorithm Design</span>
                                <MazeGenerator/>
                            </div>
                    </div>
                </div>
                <div>
                    <ButtonBase component="div" sx={{'& .MuiTouchRipple-child': {backgroundColor: '#F0B6D5',},}} class="uk-card-large" data-uk-toggle="target: #modal-sudoku" style={{backgroundImage: `url(${sudoku})`, borderRadius: 9, padding: 0}}>
                        <div class="uk-card-secondary uk-card-body" style={{textAlign: "left", paddingLeft: 32, paddingTop: 32, height: "250px", backdropFilter: "blur(2px) brightness(100%)"}}>
                            <h3 class="uk-card-title" style={{color: "#ebebeb", fontSize: isSmallScreen ? "16px" : "20px"}}>Supreme Sudoku Solver</h3>
                            <div class="uk-card-badge uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1, paddingLeft: 8, marginTop: -16, marginRight: -16}}>Comp Sci</div>
                            <div class="uk-grid" style={{justifyContent: "space-between"}}>
                                <p style={{display: "inline-block", color: "#cecece", fontSize: isSmallScreen ? "12px" : "16px"}}>The Supreme Backtracking Sudoku Algorithm</p>
                                <p class="hover-text" style={{position: "absolute", paddingRight: 32, fontSize: isSmallScreen ? "10px" : "14px", marginBottom: -16, color: "#cecece", verticalAlign: "bottom"}}>Read more <span class="uk-margin-small-right" style={{marginTop: -4, marginLeft: -2}} uk-icon="chevron-right"></span></p>
                            </div>
                        </div>
                    </ButtonBase>
                    <div id="modal-sudoku" class="uk-modal-container" data-uk-modal>
                            <div className="uk-modal-dialog uk-modal-body">
                                <button class="uk-modal-close-default" type="button" uk-close uk-icon="close"></button>
                                <h2 className="uk-modal-title" style={{color: "#F0B6D5", marginBottom: 0}}>Supreme Sudoku Solver</h2>
                                <h3 style={{marginTop: 0, marginBottom: 0, color: "#7c7788", fontSize: isSmallScreen ? "16px" : "20px"}}>The Supreme Backtracking Sudoku Algorithm</h3>
                                <h4 style={{marginTop: 0, marginBottom: 8, color: "#7c7788"}}>April 2018 - May 2018</h4>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>C++</span>
                                <span class="uk-label" style={{backgroundColor: "#AFEEEEc0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>SFML</span>
                                <span class="uk-label" style={{backgroundColor: "#98FB98c0", color: "#585858", marginRight: 8, fontVariantCaps:"normal", textTransform: "none", borderRadius: 4, paddingBottom: 1}}>Algorithm Design</span>
                                <SudokuSolver/>
                            </div>
                    </div>
                </div>
            </div>
            </div>
            </a>
        </li>
        <li>
            <a style={{cursor: "default"}}>
            <h1 style={{fontSize: isSmallScreen ? "14px" : "28px"}} uk-scrollspy="cls: uk-animation-slide-bottom; repeat: false">\photography</h1>
            <li>
                <a style={{marginBottom: "32px", cursor: "default"}}>
                    <h2 style={{fontSize: isSmallScreen ? "12px" : "22px"}} uk-scrollspy="cls: uk-animation-slide-bottom; repeat: false">\nighttime</h2>
                    <p style={{width: isSmallScreen ? "55%" : "100%", textAlign: "justify", paddingRight: "8%", fontSize: isSmallScreen ? "12px" : "16px"}} uk-scrollspy="cls: uk-animation-slide-bottom; repeat: false">As part of an independent research project I took a part of during the Summer of 2020, I learned how to take night sky photographs. I fell in love with the process of it and ever since have done it as a hobby. Here you can see some of my best work as of now. Keep an eye out because I intend to do even more night sky photography in the future!</p>
                     <NightSkyEmblaCarousel slides={Array.from(Array(26).keys())} options={{loop: true}}/>
                </a>
            </li>
            <li>
                <a style={{cursor: "default"}}>
                    <h2 style={{fontSize: isSmallScreen ? "12px" : "22px"}} uk-scrollspy="cls: uk-animation-slide-bottom; repeat: false">\daytime</h2>
                    <p style={{width: isSmallScreen ? "55%" : "100%", textAlign: "justify", paddingRight: "8%", fontSize: isSmallScreen ? "12px" : "16px"}} uk-scrollspy="cls: uk-animation-slide-bottom; repeat: false">Aside from my night-sky photography, I have broadened my photography passion to include day-time photography as well. Whenever I travel, I make sure to bring my camera with me. Below are some of my favorite photos from my travels.</p>
                    <PhotographyEmblaCarousel slides={Array.from(Array(19).keys())} options={{loop: true}} />
                </a>
            </li>
            
            </a>
        </li>
        </ul>
    </div>
      
    </div>;
};

export default Projects;